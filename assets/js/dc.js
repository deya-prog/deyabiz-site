/*!
 * deya business — page runtime
 * Renders the page templates ({{holes}}, <sc-for>, <sc-if>, on* bindings) and keeps them
 * in sync with component state. Pages ship pre-rendered; this script only adds interaction.
 */
(function (global) {
  'use strict';

  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;

  function lookup(scope, expr) {
    expr = String(expr || '').trim();
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
    var parts = expr.split('.');
    var v = scope;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }

  function interp(str, scope) {
    return String(str).replace(HOLE, function (_, e) {
      var v = lookup(scope, e);
      return v == null ? '' : String(v);
    });
  }

  function single(str) {
    var m = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/.exec(str || '');
    return m ? m[1] : null;
  }

  function renderNode(node, scope, doc, handlers, out, client) {
    var c;
    if (node.nodeType === 3) {
      out.push(doc.createTextNode(interp(node.nodeValue, scope)));
      return;
    }
    if (node.nodeType !== 1) return;
    var name = node.localName;
    if (name === 'sc-for') {
      var list = lookup(scope, single(node.getAttribute('list'))) || [];
      var as = node.getAttribute('as') || 'item';
      for (var i = 0; i < list.length; i++) {
        var s = Object.create(scope);
        s[as] = list[i];
        for (c = node.firstChild; c; c = c.nextSibling) renderNode(c, s, doc, handlers, out, client);
      }
      return;
    }
    if (name === 'sc-if') {
      if (!lookup(scope, single(node.getAttribute('value')))) return;
      for (c = node.firstChild; c; c = c.nextSibling) renderNode(c, scope, doc, handlers, out, client);
      return;
    }
    var el = doc.createElementNS(node.namespaceURI, name);
    for (var a = 0; a < node.attributes.length; a++) {
      var at = node.attributes[a];
      if (/^on[a-z]+$/i.test(at.name)) {
        var fn = lookup(scope, single(at.value));
        if (typeof fn === 'function') {
          var id = handlers.push(fn) - 1;
          el.setAttribute('data-dc-on-' + at.name.slice(2).toLowerCase(), String(id));
        }
        continue;
      }
      if (at.name.indexOf('hint-') === 0) continue;
      if (client && name === 'video' && (at.name === 'src' || at.name === 'autoplay')) {
        el.setAttribute('data-dc-' + at.name, interp(at.value, scope));
        continue;
      }
      if (at.namespaceURI) el.setAttributeNS(at.namespaceURI, at.name, interp(at.value, scope));
      else el.setAttribute(at.name, interp(at.value, scope));
    }
    var kids = [];
    var src = name === 'template' && node.content ? node.content : node;
    for (c = src.firstChild; c; c = c.nextSibling) renderNode(c, scope, doc, handlers, kids, client);
    for (var k = 0; k < kids.length; k++) el.appendChild(kids[k]);
    out.push(el);
  }

  function render(tplRoot, vals, doc, client) {
    var handlers = [];
    var out = [];
    for (var c = tplRoot.firstChild; c; c = c.nextSibling) renderNode(c, vals, doc, handlers, out, client);
    var wrap = doc.createElement('div');
    for (var i = 0; i < out.length; i++) wrap.appendChild(out[i]);
    return { wrap: wrap, handlers: handlers };
  }

  class DCLogic {
    constructor(props) {
      this.props = props || {};
      this.state = {};
    }
    setState(patch) {
      this.state = Object.assign({}, this.state, patch);
      if (this.__update) this.__update();
    }
  }

  var FORM_FIELDS = { INPUT: 1, TEXTAREA: 1, SELECT: 1, OPTION: 1 };

  function mount(Component, props) {
    var doc = global.document;
    var root = doc.getElementById('dc-root');
    var tpl = doc.getElementById('dc-template');
    if (!root || !tpl) return null;
    var comp = new Component(props);
    var handlers = [];
    function update() {
      var r = render(tpl.content, comp.renderVals(), doc, true);
      handlers = r.handlers;
      global.morphdom(root, r.wrap, {
        childrenOnly: true,
        onBeforeElUpdated: function (from, to) {
          if (FORM_FIELDS[from.tagName] || from.tagName === 'VIDEO') return false;
          if (from.isEqualNode(to)) return false;
          return true;
        }
      });
    }
    comp.__update = update;
    ['click', 'submit', 'change', 'input'].forEach(function (type) {
      root.addEventListener(type, function (e) {
        var el = e.target && e.target.closest ? e.target.closest('[data-dc-on-' + type + ']') : null;
        if (!el || !root.contains(el)) return;
        var fn = handlers[+el.getAttribute('data-dc-on-' + type)];
        if (fn) fn(e);
      });
    });
    update();
    return comp;
  }

  var api = { render: render, mount: mount, DCLogic: DCLogic, interp: interp, lookup: lookup };
  if (typeof module === 'object' && module.exports) module.exports = api;
  global.DC = api;
  global.DCLogic = DCLogic;
})(typeof window !== 'undefined' ? window : globalThis);
