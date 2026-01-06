// pages/address/list/list.ts
Page({
  data: {
    addressList: [
      {
        id: '1',
        name: '张三',
        tel: '13800138000',
        province: '山东省',
        city: '烟台市',
        county: '栖霞市',
        addressDetail: '桃村镇88号果园',
        isDefault: true
      },
      {
        id: '2',
        name: '李四',
        tel: '13900139000',
        province: '北京市',
        city: '北京市',
        county: '朝阳区',
        addressDetail: '三里屯SOHO A座',
        isDefault: false
      }
    ]
  },

  onLoad() {
    // 实际应从后端获取列表
  },

  onAdd() {
    wx.navigateTo({ url: '/pages/address/edit/edit' });
  },

  onEdit(e: any) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/address/edit/edit?id=${id}` });
  },

  onDelete(e: any) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '提示',
      content: '确定要删除该地址吗？',
      success: (res) => {
        if (res.confirm) {
          // 模拟删除
          const newList = this.data.addressList.filter((item: any) => item.id !== id);
          this.setData({ addressList: newList });
          wx.showToast({ title: '删除成功', icon: 'success' });
        }
      }
    });
  },

  onSelect(e: any) {
    // 如果是选择地址模式（从订单页跳过来），则返回上一页
    // const pages = getCurrentPages();
    // const prevPage = pages[pages.length - 2];
    // prevPage.setData({ selectedAddress: e.currentTarget.dataset.item });
    // wx.navigateBack();
  }
})
