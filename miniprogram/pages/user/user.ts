// pages/user/user.ts
Page({
  data: {
    addressList: [
      { id: 1, name: '张三', tel: '138****0000', address: '山东省烟台市栖霞市桃村镇88号' },
      { id: 2, name: '李四', tel: '139****1111', address: '北京市朝阳区...' }
    ]
  },

  onLoad() {},

  goToCart() {
    wx.navigateTo({ url: '/pages/cart/cart' });
  },

  goToOrder(e: any) {
    const type = e.currentTarget.dataset.type;
    wx.navigateTo({ url: `/pages/order/list/list?type=${type}` });
  },

  goToAddressEdit() {
    wx.navigateTo({ url: '/pages/address/edit/edit' });
  },
  
  goToSeller() {
    wx.navigateTo({ url: '/pages/seller/dashboard/dashboard' });
  }
})
