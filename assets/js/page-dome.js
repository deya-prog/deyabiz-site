(function () {
class Component extends DCLogic {
  renderVals() {
    const accent = this.props.accent ?? '#1E3A32';
    const st = this.state || {};
    const picked = st.mat || 'canvas';
    const data = [
      { id: 'canvas', label: '帆布與布旗', fit: '通常適合做成托特、側背與小型配件。', check: '厚度、塗層、印刷面積與數量。' },
      { id: 'uniform', label: '制服與布料', fit: '適合做成小型配件或內裡。', check: '纖維成分、顏色與數量。' },
      { id: 'print', label: '展場與廣告輸出', fit: '部分材質適合再生。', check: '材質類型（PVC 或布質）、尺寸與清潔方式。' },
      { id: 'other', label: '其他材料', fit: '告訴我們材料照片與數量，提案前會先說明可行性。', check: '材料照片、成分與每批數量。' }
    ];
    const materials = data.map((m) => ({
      label: m.label,
      pick: () => this.setState({ mat: m.id }),
      bg: m.id === picked ? accent : '#FFFFFF',
      fg: m.id === picked ? '#FFFFFF' : '#151816',
      bd: m.id === picked ? accent : '#C9D1CB'
    }));
    const mat = data.find((m) => m.id === picked) || data[0];
    return { accent, materials, mat };
  }
}
window.DC.mount(Component, { accent: '#1E3A32' });
})();
