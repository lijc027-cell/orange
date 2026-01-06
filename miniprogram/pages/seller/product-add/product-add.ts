// pages/seller/product-add/product-add.ts
import Toast from '@vant/weapp/toast/toast';

Page({
  data: {
    title: '',
    categoryId: '',
    categoryText: '',
    showCategory: false,
    categoryColumns: ['水果', '蔬菜', '干果', '礼盒'],
    
    fileList: [],
    
    skuList: [
      { name: '', price: '', stock: '' }
    ],
    
    freightType: '1' // 1: 包邮, 2: 按地区
  },

  // 字段输入
  onFieldChange(e: any) {
    const field = e.currentTarget.dataset.field;
    this.setData({ [field]: e.detail });
  },

  // 分类选择
  showCategoryPopup() {
    this.setData({ showCategory: true });
  },
  onCategoryCancel() {
    this.setData({ showCategory: false });
  },
  onCategoryConfirm(e: any) {
    const { value } = e.detail;
    this.setData({
      categoryText: value,
      categoryId: '1', // 模拟ID
      showCategory: false
    });
  },

  // 图片上传
  afterRead(event: any) {
    const { file } = event.detail;
    const { fileList } = this.data;
    const newFiles = Array.isArray(file) ? file : [file];
    newFiles.forEach(item => {
      // @ts-ignore
      fileList.push({ ...item, url: item.url });
    });
    this.setData({ fileList });
  },
  deleteImg(event: any) {
    const { index } = event.detail;
    const { fileList } = this.data;
    fileList.splice(index, 1);
    this.setData({ fileList });
  },

  // SKU 管理
  addSku() {
    const { skuList } = this.data;
    skuList.push({ name: '', price: '', stock: '' });
    this.setData({ skuList });
  },
  removeSku(e: any) {
    const index = e.currentTarget.dataset.index;
    const { skuList } = this.data;
    skuList.splice(index, 1);
    this.setData({ skuList });
  },
  onSkuChange(e: any) {
    const { index, field } = e.currentTarget.dataset;
    const { skuList } = this.data;
    // @ts-ignore
    skuList[index][field] = e.detail;
    this.setData({ skuList });
  },

  // 运费
  onFreightChange(event: any) {
    this.setData({ freightType: event.detail });
  },
  onFreightClick(event: any) {
    const { name } = event.currentTarget.dataset;
    this.setData({ freightType: name });
  },

  // 提交发布
  submit() {
    const { title, categoryId, fileList, skuList } = this.data;

    // 验证
    if (!title) return Toast('请输入商品标题');
    if (!categoryId) return Toast('请选择商品分类');
    if (fileList.length === 0) return Toast('请至少上传一张图片');

    // SKU 验证
    for (let i = 0; i < skuList.length; i++) {
      const sku = skuList[i];
      if (!sku.name || !sku.price || !sku.stock) {
        return Toast(`请完善规格${i + 1}的信息`);
      }
    }

    wx.showLoading({ title: '发布中...' });
    
    // 模拟提交
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({ title: '发布成功', icon: 'success' });
      setTimeout(() => wx.navigateBack(), 1500);
    }, 1500);
  }
})
