// pages/seller/orders/orders.ts
import Toast from '@vant/weapp/toast/toast';

Page({
  data: {
    activeTab: '0',
    searchValue: '',
    pendingCount: 5,
    
    orderList: [
      {
        id: '1',
        orderNo: 'ORDER20260106001',
        createTime: '2026-01-06 12:00:00',
        status: 2, // 待发货
        statusText: '待发货',
        title: '烟台红富士苹果',
        skuName: '10斤量贩装',
        image: 'https://img.yzcdn.cn/vant/apple-1.jpg',
        price: '58.00',
        quantity: 1,
        buyerName: '张三',
        buyerPhone: '13800138000',
        buyerAddress: '山东省烟台市栖霞市桃村镇88号果园'
      },
      {
        id: '2',
        orderNo: 'ORDER20260105002',
        createTime: '2026-01-05 10:00:00',
        status: 3, // 已发货
        statusText: '已发货',
        title: '烟台红富士苹果',
        skuName: '5斤家庭装',
        image: 'https://img.yzcdn.cn/vant/apple-2.jpg',
        price: '29.90',
        quantity: 2,
        buyerName: '李四',
        buyerPhone: '13900139000',
        buyerAddress: '北京市朝阳区',
        trackingNumber: 'SF123456'
      }
    ],

    showShip: false,
    currentOrderId: '',
    shipCompany: '',
    shipNo: ''
  },

  onLoad() {},

  onTabChange(e: any) {
    this.setData({ activeTab: e.detail.name });
  },

  onSearchChange(e: any) {
    this.setData({ searchValue: e.detail });
  },
  onSearch() {
    Toast(`搜索：${this.data.searchValue}`);
  },

  onCopyAddress(e: any) {
    wx.setClipboardData({
      data: e.currentTarget.dataset.address,
      success: () => Toast('地址已复制')
    });
  },

  // 发货流程
  showShipDialog(e: any) {
    // 如果是已发货状态(status=3)，则为修改物流
    const { id, status, tracking } = e.currentTarget.dataset;
    
    this.setData({
      showShip: true,
      currentOrderId: id,
      shipCompany: status === 3 ? '顺丰速运' : '', // 模拟回填
      shipNo: status === 3 ? tracking : ''
    });
  },
  onShipClose() {
    this.setData({ showShip: false });
  },
  onShipFieldChange(e: any) {
    const field = e.currentTarget.dataset.field;
    this.setData({ [field]: e.detail });
  },
  onScanCode() {
    wx.scanCode({
      success: (res) => {
        this.setData({ shipNo: res.result });
      }
    });
  },
  onShipConfirm() {
    const { shipCompany, shipNo } = this.data;
    if (!shipCompany || !shipNo) {
      Toast('请填写完整发货信息');
      return;
    }
    
    wx.showLoading({ title: '提交中...' });
    setTimeout(() => {
      wx.hideLoading();
      this.setData({ showShip: false });
      Toast.success('操作成功');
    }, 1000);
  },

  onExport() {
    wx.showLoading({ title: '生成报表中...' });
    setTimeout(() => {
      wx.hideLoading();
      wx.showModal({
        title: '导出成功',
        content: '报表已生成，是否复制下载链接？',
        success: (res) => {
          if (res.confirm) {
            wx.setClipboardData({ data: 'https://example.com/download/orders.xlsx' });
          }
        }
      });
    }, 1500);
  }
})
