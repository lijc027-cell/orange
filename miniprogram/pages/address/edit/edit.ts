// pages/address/edit/edit.ts
import Toast from '@vant/weapp/toast/toast';
// 实际开发中应引入完整的 area-data，这里仅做示例
const areaList = {
  province_list: {
    110000: '北京市',
    120000: '天津市',
    370000: '山东省'
  },
  city_list: {
    110100: '北京市',
    120100: '天津市',
    370600: '烟台市'
  },
  county_list: {
    110101: '东城区',
    110102: '西城区',
    110105: '朝阳区',
    370686: '栖霞市'
  }
};

Page({
  data: {
    isEdit: false,
    smartAddress: '',
    name: '',
    tel: '',
    region: '',
    addressDetail: '',
    tag: '',
    isDefault: false,
    showArea: false,
    areaList: areaList
  },

  onLoad(options: any) {
    if (options.id) {
      wx.setNavigationBarTitle({ title: '编辑地址' });
      this.setData({
        isEdit: true,
        // 模拟回填数据
        name: '张三',
        tel: '13800138000',
        region: '山东省烟台市栖霞市',
        addressDetail: '桃村镇88号果园',
        tag: '家',
        isDefault: true
      });
    }
  },

  onFieldChange(e: any) {
    const field = e.currentTarget.dataset.field;
    this.setData({ [field]: e.detail });
  },

  onSwitchChange({ detail }: any) {
    this.setData({ isDefault: detail });
  },

  selectTag(e: any) {
    this.setData({ tag: e.currentTarget.dataset.tag });
  },

  showAreaPopup() {
    this.setData({ showArea: true });
  },

  onAreaCancel() {
    this.setData({ showArea: false });
  },

  onAreaConfirm(e: any) {
    const values = e.detail.values;
    const region = values.map((item: any) => item.name).join('');
    this.setData({
      region,
      showArea: false
    });
  },

  // 智能识别逻辑 (模拟)
  onSmartChange(e: any) {
    this.setData({ smartAddress: e.detail });
  },
  parseAddress() {
    const text = this.data.smartAddress;
    if (!text) return Toast('请粘贴地址信息');
    
    // 简单的模拟解析
    // 实际项目中建议调用后端 API 或使用第三方库
    this.setData({
      name: '智能用户',
      tel: '13800138000',
      region: '北京市朝阳区',
      addressDetail: '解析出的详细地址...'
    });
    Toast.success('识别成功');
  },

  onSave() {
    const { name, tel, region, addressDetail } = this.data;
    
    // 表单验证
    if (!name) return Toast('请填写姓名');
    if (!tel) return Toast('请填写电话');
    if (!/^1\d{10}$/.test(tel)) return Toast('手机号格式不正确');
    if (!region) return Toast('请选择地区');
    if (!addressDetail) return Toast('请填写详细地址');

    wx.showLoading({ title: '保存中...' });
    
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({ title: '保存成功' });
      setTimeout(() => wx.navigateBack(), 1500);
    }, 1000);
  },

  onDelete() {
    wx.showModal({
      title: '提示',
      content: '确定要删除该地址吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({ title: '删除成功' });
          setTimeout(() => wx.navigateBack(), 1500);
        }
      }
    });
  }
})
