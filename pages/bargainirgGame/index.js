// pages/bargainirgGame/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    titleTop: 0,
    loading: true,
    progress: 0.2,
    inviteFriends: 0
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    const res = wx.getMenuButtonBoundingClientRect();
    this.setData({
      titleTop: res.top + res.height + 20,
      loading: true
    });
    this.updateProgress();
  },

  updateProgress() {
    const {
      progress
    } = this.data;
    setTimeout(() => {
      if (progress >= 1) {
        this.setData({
          loading: false
        })
        return;
      }
      this.setData({
        progress: (progress * 100 + 0.05 * 100) / 100
      }, () => {
        this.updateProgress()
      })
    }, 100)

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})