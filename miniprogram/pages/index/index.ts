// index.ts
Page({
  data: {
    // 页面数据
  },
  
  onLoad() {
    // 页面加载逻辑
  },

  goToDetail() {
    wx.navigateTo({
      url: '/pages/goods/detail/detail'
    });
  },

  goToUser() {
    wx.switchTab({
      url: '/pages/user/user'
    });
  }
})
