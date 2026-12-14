(function () {
class Component extends DCLogic {
  renderVals() {
    const accent = this.props.accent ?? '#1E3A32';
    const st = this.state || {};
    const picked = st.picked || 'staff';
    const qty = st.qty || 1000;
    const data = [
      { id: 'event', label: '活動・記者會', solution: '企業禮贈與員工福利', desc: '讓來賓帶走的紀念品，是一個之後還會背出門的包。', caseText: '可參考：萬海 1,000 多套海廢 ESG 禮盒', moq: '現貨加 logo 50 個起', href: '/gifting/' },
      { id: 'sports', label: '運動會・員工社團', solution: '運動後背包與乾濕分離袋', desc: '為流汗的場合設計：耐磨、輕量、乾濕分離。', caseText: '三鐵賽聯名背包', moq: '現貨加 logo 50 個起', href: '/gifting/' },
      { id: 'pr', label: '公關形象禮・股東會', solution: 'ESG 禮盒與碳足跡商品', desc: '附上碳足跡資訊卡的禮物，本身就說明了企業的立場。', caseText: '萬海 1,000 多套海廢 ESG 禮盒', moq: '完全客製 300 個起', href: '/gifting/' },
      { id: 'staff', label: '員工福利・年節禮', solution: '企業後背包與 ESG 禮盒', desc: '同仁每天通勤都用得到的禮物，發下去之後不會收進抽屜。', caseText: '玉山銀行 1,500 個後背包', moq: '現貨加 logo 50 個起', href: '/gifting/' },
      { id: 'esg', label: '永續採購', solution: 'ESG 永續採購與循環訂閱', desc: '選用完成第三方碳足跡查證的商品，用完由 deya 回收再製。', caseText: '台積電 3,000 個海廢回收材料背包', moq: '年度採購合約', href: '#promise' },
      { id: 'collab', label: '品牌聯名', solution: '品牌聯名：委製、授權、再生共創', desc: '讓你的品牌被粉絲、會員與校友帶著走。', caseText: '國家地理、故宮、三鐵賽、新北國王隊', moq: '依聯名模式評估', href: '#collab' },
      { id: 'waste', label: '處理企業廢棄物', solution: '企業廢棄物再生', desc: '把退役的帆布、制服與旗幟，做成有故事的商品。', caseText: '大巨蛋演唱會退役帆布', moq: '依材料量評估', href: '/cases/taipei-dome/' },
      { id: 'odm', label: '自有品牌代工', solution: '產業製造與循環科技（ODM／OEM）', desc: '研發、打樣、量產與品質管理，由 deya.ai 團隊對接。', caseText: '科技大廠電腦包', moq: '依專案評估', href: 'https://deya.ai' }
    ];
    const situations = data.map((d) => {
      const on = d.id === picked;
      return Object.assign({}, d, {
        pick: () => this.setState({ picked: d.id }),
        bg: on ? accent : '#FFFFFF',
        fg: on ? '#FFFFFF' : '#151816',
        bd: on ? accent : '#C9D1CB'
      });
    });
    const current = situations.find((s) => s.id === picked) || situations[0];
    const qtys = [500, 1000, 3000, 10000].map((n) => ({
      label: n.toLocaleString('en-US') + ' 件',
      pick: () => this.setState({ qty: n }),
      bg: n === qty ? accent : '#FFFFFF',
      fg: n === qty ? '#FFFFFF' : '#151816',
      bd: n === qty ? accent : '#C9D1CB'
    }));
    const total = Math.round(qty * 1.13).toLocaleString('en-US');
    return { accent, situations, current, qtys, qtyLabel: qty.toLocaleString('en-US'), total };
  }
}
window.DC.mount(Component, { accent: '#1E3A32' });
})();
