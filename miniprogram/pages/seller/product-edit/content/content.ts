// pages/seller/product-edit/content/content.ts
import Toast from '@vant/weapp/toast/toast';

Page({
  data: {
    activeTab: 'editor',
    wordCount: 0,
    saveStatus: '已保存',
    editorCtx: null as any,
    
    historyList: [
      { id: 1, version: 'v1.2', time: '2026-01-05 14:00', user: '张三', status: '已通过' },
      { id: 2, version: 'v1.1', time: '2026-01-04 10:00', user: '张三', status: '已驳回' }
    ],

    timer: null as any
  },

  onLoad() {
    // 自动保存定时器
    this.data.timer = setInterval(() => {
      this.autoSave();
    }, 30000);
  },

  onUnload() {
    clearInterval(this.data.timer);
  },

  onTabChange(e: any) {
    this.setData({ activeTab: e.detail.name });
  },

  onEditorReady() {
    wx.createSelectorQuery().select('#editor').context((res) => {
      this.data.editorCtx = res.context;
      // 模拟回显内容
      this.data.editorCtx.setContents({
        html: '<p>这里是果园的故事...</p>'
      });
    }).exec();
  },

  onEditorInput(e: any) {
    const { text } = e.detail;
    this.setData({
      wordCount: text.length - 1, // 去除末尾换行
      saveStatus: '编辑中...'
    });
  },

  // 格式化操作
  format(e: any) {
    const { name, value } = e.target.dataset;
    if (!name) return;
    this.data.editorCtx.format(name, value);
  },

  insertImage() {
    wx.chooseImage({
      count: 1,
      success: (res) => {
        this.data.editorCtx.insertImage({
          src: res.tempFilePaths[0],
          width: '100%',
          alt: '商品图片'
        });
      }
    });
  },

  autoSave() {
    if (this.data.saveStatus === '编辑中...') {
      this.data.editorCtx.getContents({
        success: (res: any) => {
          wx.setStorageSync('draft_content', res.html);
          this.setData({ saveStatus: '已自动保存 ' + new Date().toTimeString().substring(0, 5) });
        }
      });
    }
  },

  submitAudit() {
    this.data.editorCtx.getContents({
      success: (res: any) => {
        if (!res.text || res.text.trim().length === 0) {
          return Toast('内容不能为空');
        }
        
        wx.showLoading({ title: '提交中...' });
        setTimeout(() => {
          wx.hideLoading();
          Toast.success('提交审核成功');
          // 24小时审核提示
          wx.showModal({
            title: '提交成功',
            content: '内容已提交审核，预计24小时内完成，期间展示旧版本。',
            showCancel: false,
            success: () => wx.navigateBack()
          });
        }, 1500);
      }
    });
  }
})
