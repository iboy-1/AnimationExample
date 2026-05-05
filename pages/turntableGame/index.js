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
    translateYDistance: 0,
    cardAnimateModel: 0,
    selectCardTranslateX: true,
    busy: false,
  },

  animateEnd() {
    console.log("哈哈哈");
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    
  },

  async getCardList() {
    const {cards, myCardList} = await this.createCardList();
    const cardAnimateModel = myCardList.length;
    this.fillEmptyCard(myCardList);
    this.setData({
      cards,
      selectCards: myCardList,
      cardAnimateModel,
      cardCopyList: JSON.parse(JSON.stringify(cards)),
    }, () => {
      this.setData({
         scrollLeft: 142 / this.data.pxToRpx
      })
    })
  },

  fillEmptyCard(cardList) {
    if (cardList.length !== 2) return;
    const emptyCard = {
      type: 'empty'
    }
    cardList.splice(1, 0, emptyCard);
  },

  createCardList() {
    const cards = [];
    const angleStep = 360 / 40; // 每张间隔角度
    return new Promise((resolve) => {
      for (let index = 0; index < 40; index++) {
        const i = index % this.cardType.length;
        cards.push({
          ...this.cardType[i],
          id: index,
          angle: angleStep * index * -1
        })
      }
      resolve({
        cards,
        myCardList: []
      });
    })
  },
  
  handle() {
    const {cardCopyList, selectCards, cardAnimateModel, busy} = this.data;
    if (busy) return;
    this.setData({
      isRotating: true,
      busy: true,
      cards: JSON.parse(JSON.stringify(cardCopyList)),
      scrollLeft: 142 / this.data.pxToRpx
    }, () => {
      // 模拟接口请求时延
      setTimeout(() => {
        const selectId = Math.floor(Math.random() * 4) + 1;
        const index = this.data.cards.findIndex((i, index) => index > 4 && i.cardTypeId === selectId);
        const selectCard = this.data.cards[index];
        const targetAngle = index * 9;
        let angle =  180 + 180 + targetAngle;
        this.setData({
          isRotating: false,
          selectIndex: index,
          selectCard,
          angle
        }, () => {
          let baseDelay = 900;
          let cardAnimateModelTemp = cardAnimateModel;
          if (cardAnimateModelTemp < 3) {
            baseDelay += 800;
          }
          if (cardAnimateModel === 2) {
            this.setData({
              selectCardTranslateX: false
            })
          }
          cardAnimateModelTemp += 1;
          setTimeout(() => {
            this.data.cards.splice(index, 1);
            this.data.cards.forEach((i, index) => {
              i.angle = -(index * 9);
            });
            selectCards.splice(1, 0, selectCard);
            this.fillEmptyCard(selectCards);

            if (cardAnimateModel === 2) {
              const idx = selectCards.findIndex(i => i.type && i.type === 'empty');
              if (idx !== -1) {
                selectCards.splice(idx, 1);
              }
            }
            
            this.setData({
              selectCards,
              busy: false,
              cardAnimateModel: cardAnimateModelTemp,
              selectCardTranslateX: true,
              cards: this.data.cards,
              selectIndex: null,
              selectCard: null
            })
          }, baseDelay)
        })
      }, 2000)
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  async onReady() {
    this.data.pxToRpx = 750 / wx.getWindowInfo().windowWidth;
    await this.getCardList();
    await this.calcElementAttr();
    
  },

  calcElementAttr() {
    return new Promise((resolve, reject) => {
      const query = wx.createSelectorQuery();
      query.select("#placeholder").boundingClientRect();
      query.select("#scroll").boundingClientRect();
      query.exec(res => {
        const translateYDistance = res[1].top - res[0].top + 51;
        this.setData({
          translateYDistance
        })
        resolve();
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