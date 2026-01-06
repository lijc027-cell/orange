// pages/seller/dashboard/dashboard.ts
import Toast from '@vant/weapp/toast/toast';

Page({
  data: {
    isAuth: false,
    showAuth: false
  },

  onLoad() {
    this.checkAuth();
  },

  checkAuth() {
    // 模拟检查本地缓存
    const isAuth = wx.getStorageSync('seller_auth');
    if (isAuth) {
      this.setData({ isAuth: true });
    } else {
      this.setData({ showAuth: true });
    }
  },

  goToPublish() {
    wx.navigateTo({
      url: '/pages/seller/product-add/product-add'
    });
  },

  // 模拟验证
  onAuthConfirm() {
    wx.showLoading({ title: '验证中...' });
    setTimeout(() => {
      wx.hideLoading();
      wx.setStorageSync('seller_auth', true);
      this.setData({ 
        isAuth: true,
        showAuth: false 
      });
      Toast.success('身份验证通过');
    }, 1500);
  },
  
  onAuthCancel() {
    wx.navigateBack();
  }
})
