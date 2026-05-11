// index.js
import {getBargainSessionAPI} from '../../api/bargain'

Page({
  data: {
    motto: 'Hello World',
    userInfo: {
      nickName: '',
    },
    hasUserInfo: false,
    canIUseGetUserProfile: wx.canIUse('getUserProfile'),
    canIUseNicknameComp: wx.canIUse('input.type.nickname'),
  },
  bindViewTap(e) {
    console.log(e);
    const { url } = e.target.dataset;
    console.log(url);
    wx.navigateTo({
      url: url
    })
  },
  onLoad(options) {
    getBargainSessionAPI({campaignId: options.campaignId}).then(res => {
      console.log(res);
    })
  }
})
