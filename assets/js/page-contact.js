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
      const body = new URLSearchParams();
      new FormData(form).forEach((v, k) => { if (typeof v === 'string' && v.trim() && v !== '請選擇') body.append(k, v.trim()); });
      body.set('合作方式', mode || '未選');
      body.set('想要的品類', catList.filter((c) => picked[c]).join('、') || '未選');
      const pageNames = { '/': '首頁', '/gifting/': '企業禮贈頁', '/cases/taipei-dome/': '大巨蛋案例頁', '/subscribe/': '企業採購名單頁', '/privacy/': '個資告知頁', '/contact/': '預約諮詢頁' };
      let from = '直接開啟';
      try { if (document.referrer) { const u = new URL(document.referrer); from = u.host === location.host ? (pageNames[u.pathname] || u.pathname) : document.referrer; } } catch (err) {}
      const cta = new URLSearchParams(location.search).get('cta') || '';
      body.set('來源頁面', from + (cta ? '｜' + cta : ''));
      const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
      const timer = setTimeout(() => { if (ctrl) ctrl.abort(); }, 25000);
      const fail = () => {
        clearTimeout(timer);
        this.setState({ sending: false, error: '這次沒有送出成功。請再按一次，或直接寫信到 sales@deya.tw、來電 02-8751-5757、加 LINE @deyabiz。' });
      };
      this.setState({ sending: true, error: '' });
      fetch('https://script.google.com/macros/s/AKfycbyyhi6HTB5hVPQW26WVoQ_8Zq5iytXyJvyhqrDWlRdfF5FBvcr805b5GIvHM3CaMeBChg/exec', { method: 'POST', body, signal: ctrl ? ctrl.signal : undefined })
        .then((r) => r.json())
        .then((res) => {
          if (!res || !res.ok) return fail();
          clearTimeout(timer);
          try { localStorage.removeItem('deyabiz.quote'); } catch (err) {}
          location.href = '/contact/thanks/';
        })
        .catch(fail);
    };
    const reset = () => this.setState({ sent: false, sending: false, error: '', mode: '', cats: {} });
    const clearQuote = () => { try { localStorage.removeItem('deyabiz.quote'); } catch (e) {} this.setState({ quoteCleared: true }); };
    return { accent, modes, cats, sent, notSent: !sent, submit, reset, submitLabel: st.sending ? '送出中…' : '送出需求', error: st.error || '', hasError: !!st.error, quoteText, quoteCount: quoteNames.length, hasQuote: quoteNames.length > 0, clearQuote };
  }
}
window.DC.mount(Component, { accent: '#1E3A32' });
})();
