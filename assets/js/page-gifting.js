(function () {
class Component extends DCLogic {
  renderVals() {
    const accent = this.props.accent ?? '#1E3A32';
    const st = this.state || {};
    const cat = st.cat || '全部';
    const stored = (() => { try { return JSON.parse(localStorage.getItem('deyabiz.quote') || '{}') || {}; } catch (e) { return {}; } })();
    const quote = st.quote || stored;
    const items = [
      { id: 'tote', cat: '托特與提袋', name: 'Carbon tote 碳足跡托特包', note: '碳足跡 1.13 kg CO₂e／件，第三方查證', price: 690, img: '/assets/media/product-carbon-tote.jpg', alt: '黑色 Carbon tote 碳足跡托特包，印有鯨魚與 Save Our Oceans，提帶寫著 I HAVE A DREAM' },
      { id: 'essence', cat: '後背包', name: 'Essence 極簡回收機能背包', note: '回收材料，16 吋筆電', price: 2980, img: '/assets/media/product-essence.jpg', alt: '縫上台大 EMBA 徽章的 Essence 極簡回收機能背包', tag: '聯名實例｜台大 EMBA' },
      { id: 'clever', cat: '後背包', name: 'deya Clever 機能電腦後背包', note: '附側提把，可手提也可後背', price: 3380, img: '/assets/media/product-clever.jpg', alt: '印上政大 EMBA 校友會標誌的 deya Clever 機能電腦後背包', tag: '聯名實例｜政大 EMBA 校友會' },
      { id: 'ocean', cat: '後背包', name: '海洋回收經典後背包', note: '海廢回收 rPET，遠見 ESG 得獎方案', price: 1880, img: '/assets/media/product-ocean-backpack.jpg', alt: '深藍色海洋回收經典後背包，附 Save Our Oceans 吊帶' },
      { id: 'cross', cat: '托特與提袋', name: 'Cross 經典托特包', note: '碳足跡 3.3 kg CO₂e／件，2023 臺灣金選', price: 1280, img: '/assets/media/product-cross-tote.jpg', alt: '黑色 Cross 經典托特包，皮革扣帶' },
      { id: 'tide', cat: '托特與提袋', name: '海潮包', note: '碳足跡 3.3 kg CO₂e／件，2025 臺灣金選', price: 1680, img: '/assets/media/product-tide-bag.jpg', alt: '卡其與黑色拼接的海潮包，捲口設計，印有 Save Our Oceans' },
      { id: 'fire', cat: '機能科技', name: 'Fireproof 科技阻燃後背包', note: '阻燃材質，16 吋筆電', price: 2280, img: '/assets/media/product-fireproof-backpack.jpg', alt: '軍綠色 Fireproof 科技阻燃後背包' },
      { id: 'sport', cat: '運動', name: '乾濕分離運動袋', note: '運動會、員工社團、賽事', price: 1680, img: '/assets/media/product-sport-bag.jpg', alt: '黑色圓筒乾濕分離運動袋，附肩背帶' },
      { id: 'box', cat: 'ESG 禮盒', name: '海廢 ESG 禮盒', note: '可附材料說明卡與感謝卡', price: 1310, img: '/assets/media/product-esg-giftbox.jpg', alt: '海廢 ESG 禮盒開箱：牛皮紙盒裡放著隨身包和魟魚造型布偶，旁邊是「把永續，放進日常裡」小卡' }
    ];
    const cats = ['全部', '後背包', '托特與提袋', '運動', 'ESG 禮盒', '機能科技'];
    const filters = cats.map((c) => ({
      label: c,
      pick: () => this.setState({ cat: c }),
      bg: c === cat ? accent : '#FFFFFF',
      fg: c === cat ? '#FFFFFF' : '#151816',
      bd: c === cat ? accent : '#C9D1CB'
    }));
    const products = items.filter((p) => cat === '全部' || p.cat === cat).map((p) => {
      const on = !!quote[p.id];
      return Object.assign({}, p, {
        hasImg: !!p.img,
        noImg: !p.img,
        priceText: p.price ? 'NT$' + String(p.price).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : '洽業務',
        toggle: () => {
          const next = Object.assign({}, quote);
          if (on) delete next[p.id]; else next[p.id] = p.name;
          try { localStorage.setItem('deyabiz.quote', JSON.stringify(next)); } catch (e) {}
          this.setState({ quote: next });
        },
        cta: on ? '已加入詢價清單' : '加入詢價清單',
        bg: on ? accent : '#FFFFFF',
        fg: on ? '#FFFFFF' : accent
      });
    });
    const quoteNames = items.filter((p) => quote[p.id]).map((p) => p.name);
    const quoteCount = quoteNames.length;
    const quoteShort = quoteNames.slice(0, 2).join('、') + (quoteCount > 2 ? ' 等' : '');
    return { accent, filters, products, quoteCount, quoteShort, hasQuote: quoteCount > 0 };
  }
}
window.DC.mount(Component, { accent: '#1E3A32' });
})();
