// pages/cart/cart.ts
import Toast from '@vant/weapp/toast/toast';

Page({
  data: {
    cartList: [
      {
        id: '1',
        title: '烟台红富士苹果',
        skuName: '10斤量贩装',
        image: 'https://img.yzcdn.cn/vant/apple-1.jpg',
        price: 58.00,
        num: 1,
        checked: true
      },
      {
        id: '2',
        title: '烟台红富士苹果',
        skuName: '5斤家庭装',
        image: 'https://img.yzcdn.cn/vant/apple-2.jpg',
        price: 29.90,
        num: 2,
        checked: false
      }
    ],
    allChecked: false,
    totalPrice: 0
  },

  onShow() {
    this.calculateTotal();
  },

  calculateTotal() {
    let total = 0;
    let checkedCount = 0;
    this.data.cartList.forEach(item => {
      if (item.checked) {
        total += item.price * item.num;
        checkedCount++;
      }
    });
    this.setData({
      totalPrice: total,
      allChecked: checkedCount === this.data.cartList.length && this.data.cartList.length > 0
    });
  },

  onCheckChange(e: any) {
    const index = e.currentTarget.dataset.index;
    const key = `cartList[${index}].checked`;
    this.setData({ [key]: e.detail });
    this.calculateTotal();
  },

  onAllCheck(e: any) {
    const checked = e.detail;
    const cartList = this.data.cartList.map(item => ({ ...item, checked }));
    this.setData({ cartList });
    this.calculateTotal();
  },

  onNumChange(e: any) {
    const index = e.currentTarget.dataset.index;
    const key = `cartList[${index}].num`;
    this.setData({ [key]: e.detail });
    this.calculateTotal();
  },

  onDelete(e: any) {
    const index = e.currentTarget.dataset.index;
    const { cartList } = this.data;
    cartList.splice(index, 1);
    this.setData({ cartList });
    this.calculateTotal();
    Toast('删除成功');
  },

  goHome() {
    wx.switchTab({ url: '/pages/index/index' });
  },

  onSubmit() {
    if (this.data.totalPrice <= 0) {
      return Toast('请选择商品');
    }
    wx.showToast({ title: '去结算', icon: 'none' });
    // 跳转订单确认页
  }
})
