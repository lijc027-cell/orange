// pages/order/list/list.ts
Page({
  data: {
    activeTab: '0',
    orderList: [
      {
        id: '1',
        orderNo: 'ORDER20260106001',
        status: 1, // 待付款
        statusText: '待付款',
        statusColor: '#FFA500',
        title: '烟台红富士苹果',
        skuName: '10斤量贩装',
        image: 'https://img.yzcdn.cn/vant/apple-1.jpg',
        price: '58.00',
        quantity: 1,
        totalAmount: '58.00'
      },
      {
        id: '2',
        orderNo: 'ORDER20260105002',
        status: 3, // 待收货
        statusText: '待收货',
        statusColor: '#4CAF50',
        title: '烟台红富士苹果',
        skuName: '5斤家庭装',
        image: 'https://img.yzcdn.cn/vant/apple-2.jpg',
        price: '29.90',
        quantity: 2,
        totalAmount: '59.80'
      }
    ]
  },

  onLoad(options: any) {
    if (options.type) {
      this.setData({ activeTab: options.type });
    }
  },

  onTabChange(e: any) {
    const type = e.detail.name;
    this.setData({ activeTab: type });
    // 实际应根据 type 请求后端接口筛选
    wx.showToast({ title: `切换到 Tab ${type}`, icon: 'none' });
  },

  goToDetail(e: any) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/order/detail/detail?id=${id}` });
  },

  onPay() {
    wx.showToast({ title: '调起支付...', icon: 'loading' });
  },

  onConfirm() {
    wx.showModal({
      title: '提示',
      content: '确认已收到货了吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({ title: '收货成功' });
        }
      }
    });
  },

  onPullDownRefresh() {
    setTimeout(() => {
      wx.stopPullDownRefresh();
    }, 1000);
  }
})
