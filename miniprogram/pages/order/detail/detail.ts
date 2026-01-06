// pages/order/detail/detail.ts
Page({
  data: {
    order: {
      orderNo: 'ORDER20260105002',
      status: 3,
      statusText: '待收货',
      statusDesc: '您的包裹已到达【烟台转运中心】',
      remainingTime: 30 * 60 * 1000, // 30分钟倒计时
      expressCompany: '顺丰速运',
      trackingNumber: 'SF1234567890',
      address: {
        name: '张三',
        tel: '138****0000',
        fullAddress: '山东省烟台市栖霞市桃村镇88号果园'
      },
      title: '烟台红富士苹果',
      skuName: '10斤量贩装',
      image: 'https://img.yzcdn.cn/vant/apple-1.jpg',
      price: '58.00',
      quantity: 1,
      totalAmount: '58.00',
      createTime: '2026-01-05 10:00:00',
      payTime: '2026-01-05 10:05:00'
    },
    steps: [
      {
        text: '【烟台市】快件已到达 烟台转运中心',
        desc: '2026-01-06 08:30'
      },
      {
        text: '【烟台市】快件已从 栖霞网点 发出',
        desc: '2026-01-05 18:00'
      },
      {
        text: '商家已发货',
        desc: '2026-01-05 16:00'
      }
    ]
  },

  onLoad(options: any) {
    if (options.id) {
      // 获取详情
      // 如果是待付款状态，设置 statusDesc
      if (this.data.order.status === 1) {
        this.setData({
          'order.statusText': '等待买家付款',
          'order.statusDesc': '剩30分钟自动关闭'
        });
      }
    }
  },

  copyNo() {
    wx.setClipboardData({
      data: this.data.order.trackingNumber,
      success: () => wx.showToast({ title: '已复制' })
    });
  }
})
