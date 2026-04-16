// pages/demo/turntableGame/index.js


Page({
  cardType: [
    {
      cardTypeId: 1,
      name: '水牛奶',
      stat: 5,
      angle: 0,
      img: 'https://cdn.20200601.com/day/20260206/29_mini_img.png'
    },
    {
      cardTypeId: 2,
      name: '老红糖',
      stat: 4,
      angle: 0,
      img: 'https://cdn.20200601.com/day/20260311/33_s.png'
    },
    {
      cardTypeId: 3,
      name: '蔗糖',
      stat: 3,
      angle: 0,
      img: 'https://cdn.20200601.com/day/20260206/28_mini_img.png'
    },
    {
      cardTypeId: 4,
      name: '冰',
      stat: 2,
      angle: 0,
      img: 'https://cdn.20200601.com/day/20260206/32_mini_img.png'
    },
    {
      cardTypeId: 5,
      name: '茉莉绿茶',
      stat: 1,
      angle: 0,
      img: 'https://cdn.20200601.com/day/20260206/27_mini_img.png'
    }
  ],
  /**
   * 页面的初始数据
   */
  data: {
    cards: [],
    selectCards: [],
    angle: 180,
    isRotating: false,
    selectIndex: null,
    selectCard: null,
    scrollLeft: null,
    pxToRpx: 0,
    translateYDistance: 0
  },

  animateEnd() {
    console.log("哈哈哈");
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    
  },

  createCardList(total = 40) {
    const cards = [];
    const angleStep = 360 / total; // 每张间隔角度

    for (let index = 0; index < total; index++) {
      const i = index % this.cardType.length;
      cards.push({
        ...this.cardType[i],
        id: index,
        angle: angleStep * index * -1
      })
    }
    this.setData({
      cards,
      selectCards: JSON.parse(JSON.stringify(cards))
    }, () => {
      this.setData({
         scrollLeft: 182.5 / this.data.pxToRpx
      })
    })
  },
  
  handle() {
    const {cards, selectCards} = this.data;
    this.setData({
      isRotating: true
    }, () => {
      // 模拟接口请求时延
      setTimeout(() => {
        const selectId = Math.floor(Math.random() * 4) + 1;
        const index = cards.findIndex((i, index) => index > 4 && i.cardTypeId === selectId);
        const selectCard = cards[index];
        const targetAngle = index * 9;
        let angle =  180 + 180 + targetAngle;
        this.setData({
          isRotating: false,
          selectIndex: index,
          selectCard,
          angle
        }, () => {
          // setTimeout(() => {
          //   cards.splice(index, 1);
          //   cards.push(selectCard);
          //   cards.forEach((i, index) => {
          //     i.angle = -(index * 9);
          //   })
          //   selectCards.splice(1, 0 , selectCard)
          //   this.setData({
          //     cards,
          //     selectCards,
          //     selectIndex: null,
          //     selectCard: null
          //   })
          // }, 1700)
        })
      }, 2000)
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    this.data.pxToRpx = 750 / wx.getWindowInfo().windowWidth;
    this.createCardList();
    const query = wx.createSelectorQuery();
    query.select("#placeholder").boundingClientRect();
    query.select("#scroll").boundingClientRect();
    query.exec(res => {
      const translateYDistance = res[1].top - res[0].top + (190 / 2 );
      this.setData({
        translateYDistance
      })
    })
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