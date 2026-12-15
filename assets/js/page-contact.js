(function () {
class Component extends DCLogic {
  renderVals() {
    const accent = this.props.accent ?? '#1E3A32';
    const st = this.state || {};
    const mode = st.mode || '';
    const stored = st.quoteCleared ? {} : (() => { try { return JSON.parse(localStorage.getItem('deyabiz.quote') || '{}') || {}; } catch (e) { return {}; } })();
    const quoteNames = Object.keys(stored).map((k) => stored[k]).filter((v) => typeof v === 'string' && v);
    const quoteText = quoteNames.join('、');
    const catOf = (n) => /ESG 禮盒/.test(n) ? 'ESG 禮盒' : /運動袋|乾濕/.test(n) ? '乾濕分離袋' : /電腦/.test(n) ? '電腦包' : /後背包|背包/.test(n) ? '後背包' : /托特|提袋|海潮/.test(n) ? '托特包' : '';
    const fromQuote = {}; quoteNames.forEach((n) => { const c = catOf(n); if (c) fromQuote[c] = true; });
    const picked = st.cats || fromQuote;
    const sent = !!st.sent;
    const modeList = ['現貨加 logo', '完全客製', '品牌聯名', 'ODM 製造', '廢棄物再生', '還不確定'];
    const modes = modeList.map((label) => {
      const on = label === mode;
      return {
        label, on: on ? 'true' : 'false',
        pick: () => this.setState({ mode: label }),
        bg: on ? accent : '#FFFFFF', fg: on ? '#FFFFFF' : '#151816', bd: on ? accent : '#C9D1CB'
      };
    });
    const catList = ['後背包', '托特包', '側背包', '乾濕分離袋', '電腦包', 'ESG 禮盒', '書包', '其他'];
    const cats = catList.map((label) => {
      const on = !!picked[label];
      return {
        label, on: on ? 'true' : 'false',
        toggle: () => this.setState({ cats: Object.assign({}, picked, { [label]: !on }) }),
        bg: on ? accent : '#FFFFFF', fg: on ? '#FFFFFF' : '#151816', bd: on ? accent : '#C9D1CB'
      };
    });
    const submit = (e) => {
      if (e && e.preventDefault) e.preventDefault();
      const form = e && e.target;
      if (!form || this.state.sending) return;
      const company = (form.querySelector('[name="公司名稱"]') || {}).value || '';
      const extra = {
        '合作方式': mode || '未選',
        '想要的品類': catList.filter((c) => picked[c]).join('、') || '未選',
        _subject: 'deyabiz.com 企業詢價：' + company,
        _template: 'table',
        _captcha: 'false',
        _next: 'https://deyabiz.com/contact/thanks/'
      };
      Object.keys(extra).forEach((k) => {
        let input = form.querySelector('input[type="hidden"][name="' + k + '"]');
        if (!input) { input = document.createElement('input'); input.type = 'hidden'; input.name = k; form.appendChild(input); }
        input.value = extra[k];
      });
      form.setAttribute('action', 'https://formsubmit.co/sales@deya.tw');
      form.setAttribute('method', 'POST');
      try { localStorage.removeItem('deyabiz.quote'); } catch (err) {}
      HTMLFormElement.prototype.submit.call(form);
      this.setState({ sending: true, error: '' });
    };
    const reset = () => this.setState({ sent: false, sending: false, error: '', mode: '', cats: {} });
    const clearQuote = () => { try { localStorage.removeItem('deyabiz.quote'); } catch (e) {} this.setState({ quoteCleared: true }); };
    return { accent, modes, cats, sent, notSent: !sent, submit, reset, submitLabel: st.sending ? '送出中…' : '送出需求', error: st.error || '', hasError: !!st.error, quoteText, quoteCount: quoteNames.length, hasQuote: quoteNames.length > 0, clearQuote };
  }
}
window.DC.mount(Component, { accent: '#1E3A32' });
})();
