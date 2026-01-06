// pages/goods/detail/detail.ts
Page({
  data: {
    showSku: false,
    skus: [
      { id: '1', name: '5斤家庭装', price: '29.90', stock: 100 },
      { id: '2', name: '10斤量贩装', price: '58.00', stock: 50 },
      { id: '3', name: '12个特大果礼盒', price: '88.00', stock: 20 }
    ],
    currentSku: { id: '2', name: '10斤量贩装', price: '58.00', stock: 50 },
    
    // 模拟身份：实际项目中应从 app.globalData 或接口获取
    isSeller: true 
  },

  onLoad() {
    // 页面加载逻辑
  },

  showSku() {
    this.setData({ showSku: true });
  },

  hideSku() {
    this.setData({ showSku: false });
  },

  selectSku(e: any) {
    const sku = e.currentTarget.dataset.sku;
    this.setData({ currentSku: sku });
  },

  onStepChange(e: any) {
    console.log('数量变化', e.detail);
  },

  onBuy() {
    wx.showToast({ title: '下单功能待接入', icon: 'none' });
    this.hideSku();
  },

  goToUser() {
    // 详情页 -> 个人中心
    wx.navigateTo({
      url: '/pages/user/user'
    });
  },

  goToEdit() {
    // 详情页 -> 内容编辑
    wx.navigateTo({
      url: '/pages/seller/product-edit/content/content'
    });
  }
})
