(function () {
class Component extends DCLogic {
  renderVals() {
    const accent = this.props.accent ?? '#1E3A32';
    const st = this.state || {};
    const mode = st.mode || '';
    const picked = st.cats || {};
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
      const data = {};
      new FormData(form).forEach((v, k) => { data[k] = v; });
      data['合作方式'] = mode || '未選';
      data['想要的品類'] = catList.filter((c) => picked[c]).join('、') || '未選';
      data._subject = 'deyabiz.com 企業詢價：' + (data['公司名稱'] || '');
      data._template = 'table';
      data._captcha = 'false';
      this.setState({ sending: true, error: '' });
      fetch('https://formsubmit.co/ajax/sales@deya.tw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      }).then((r) => r.json()).then((j) => {
        if (String(j.success) === 'true') this.setState({ sent: true, sending: false });
        else throw new Error(j.message || 'failed');
      }).catch(() => this.setState({ sending: false, error: '這次沒有送出成功。請改寄 sales@deya.tw，或撥 02-8751-5757。' }));
    };
    const reset = () => this.setState({ sent: false, sending: false, error: '', mode: '', cats: {} });
    return { accent, modes, cats, sent, notSent: !sent, submit, reset, submitLabel: st.sending ? '送出中…' : '送出需求', error: st.error || '', hasError: !!st.error };
  }
}
window.DC.mount(Component, { accent: '#1E3A32' });
})();
