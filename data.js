/* ==========================================================================
   斑马英语 S1/S2 4岁启蒙 18 关完整课程数据
   覆盖：斑马 S1 核心主题（颜色/数字/水果/家庭/动物/身体/衣物/天气/海洋/交通）
        + 男女差异化兴趣专关 + 完整 26 字母自然拼读 A–Z（5 关 + 点读字母墙）
        + 斑马 S2 核心句型与终极毕业派对
   ========================================================================== */
(function (global) {
  'use strict';

  /* Complete 26-Letter Phonics A-Z Dictionary (used by Levels 12-16 & A-Z Soundboard) */
  var PHONICS_ALPHABET = [
    { id: 'phonics-a', letter: 'A', word: 'Apple',     en: 'A · Apple',     zh: 'A 苹果',   speak: 'A, Apple',     matchSpeak: 'A is for Apple!',     art: 'phonics-a', objArt: 'apple',        color: '#EF4444' },
    { id: 'phonics-b', letter: 'B', word: 'Ball',      en: 'B · Ball',      zh: 'B 足球',   speak: 'B, Ball',      matchSpeak: 'B is for Ball!',      art: 'phonics-b', objArt: 'ball',         color: '#38BDF8' },
    { id: 'phonics-c', letter: 'C', word: 'Cat',       en: 'C · Cat',       zh: 'C 小猫',   speak: 'C, Cat',       matchSpeak: 'C is for Cat!',       art: 'phonics-c', objArt: 'cat',          color: '#FB923C' },
    { id: 'phonics-d', letter: 'D', word: 'Dog',       en: 'D · Dog',       zh: 'D 小狗',   speak: 'D, Dog',       matchSpeak: 'D is for Dog!',       art: 'phonics-d', objArt: 'dog',          color: '#EAB308' },
    { id: 'phonics-e', letter: 'E', word: 'Egg',       en: 'E · Egg',       zh: 'E 鸡蛋',   speak: 'E, Egg',       matchSpeak: 'E is for Egg!',       art: 'phonics-e', objArt: 'egg',          color: '#22C55E' },
    { id: 'phonics-f', letter: 'F', word: 'Fish',      en: 'F · Fish',      zh: 'F 小鱼',   speak: 'F, Fish',      matchSpeak: 'F is for Fish!',      art: 'phonics-f', objArt: 'fish',         color: '#A855F7' },
    { id: 'phonics-g', letter: 'G', word: 'Grape',     en: 'G · Grape',     zh: 'G 葡萄',   speak: 'G, Grape',     matchSpeak: 'G is for Grape!',     art: 'phonics-g', objArt: 'grape',        color: '#9333EA' },
    { id: 'phonics-h', letter: 'H', word: 'Hat',       en: 'H · Hat',       zh: 'H 帽子',   speak: 'H, Hat',       matchSpeak: 'H is for Hat!',       art: 'phonics-h', objArt: 'hat',          color: '#0EA5E9' },
    { id: 'phonics-i', letter: 'I', word: 'Ice cream', en: 'I · Ice cream', zh: 'I 冰淇淋', speak: 'I, Ice cream', matchSpeak: 'I is for Ice cream!', art: 'phonics-i', objArt: 'icecream',     color: '#F472B6' },
    { id: 'phonics-j', letter: 'J', word: 'Juice',     en: 'J · Juice',     zh: 'J 果汁',   speak: 'J, Juice',     matchSpeak: 'J is for Juice!',     art: 'phonics-j', objArt: 'juice',        color: '#F97316' },
    { id: 'phonics-k', letter: 'K', word: 'Kite',      en: 'K · Kite',      zh: 'K 风筝',   speak: 'K, Kite',      matchSpeak: 'K is for Kite!',      art: 'phonics-k', objArt: 'kite',         color: '#10B981' },
    { id: 'phonics-l', letter: 'L', word: 'Lion',      en: 'L · Lion',      zh: 'L 狮子',   speak: 'L, Lion',      matchSpeak: 'L is for Lion!',      art: 'phonics-l', objArt: 'lion',         color: '#F59E0B' },
    { id: 'phonics-m', letter: 'M', word: 'Moon',      en: 'M · Moon',      zh: 'M 月亮',   speak: 'M, Moon',      matchSpeak: 'M is for Moon!',      art: 'phonics-m', objArt: 'moon',         color: '#6366F1' },
    { id: 'phonics-n', letter: 'N', word: 'Nose',      en: 'N · Nose',      zh: 'N 鼻子',   speak: 'N, Nose',      matchSpeak: 'N is for Nose!',      art: 'phonics-n', objArt: 'nose',         color: '#EC4899' },
    { id: 'phonics-o', letter: 'O', word: 'Orange',    en: 'O · Orange',    zh: 'O 橙子',   speak: 'O, Orange',    matchSpeak: 'O is for Orange!',    art: 'phonics-o', objArt: 'orange-fruit', color: '#FB923C' },
    { id: 'phonics-p', letter: 'P', word: 'Pig',       en: 'P · Pig',       zh: 'P 小猪',   speak: 'P, Pig',       matchSpeak: 'P is for Pig!',       art: 'phonics-p', objArt: 'pig',          color: '#F472B6' },
    { id: 'phonics-q', letter: 'Q', word: 'Queen',     en: 'Q · Queen',     zh: 'Q 女王',   speak: 'Q, Queen',     matchSpeak: 'Q is for Queen!',     art: 'phonics-q', objArt: 'queen',        color: '#A855F7' },
    { id: 'phonics-r', letter: 'R', word: 'Rabbit',    en: 'R · Rabbit',    zh: 'R 兔子',   speak: 'R, Rabbit',    matchSpeak: 'R is for Rabbit!',    art: 'phonics-r', objArt: 'rabbit',       color: '#38BDF8' },
    { id: 'phonics-s', letter: 'S', word: 'Sun',       en: 'S · Sun',       zh: 'S 太阳',   speak: 'S, Sun',       matchSpeak: 'S is for Sun!',       art: 'phonics-s', objArt: 'sun',          color: '#EAB308' },
    { id: 'phonics-t', letter: 'T', word: 'Train',     en: 'T · Train',     zh: 'T 小火车', speak: 'T, Train',     matchSpeak: 'T is for Train!',     art: 'phonics-t', objArt: 'train',        color: '#3B82F6' },
    { id: 'phonics-u', letter: 'U', word: 'Umbrella',  en: 'U · Umbrella',  zh: 'U 雨伞',   speak: 'U, Umbrella',  matchSpeak: 'U is for Umbrella!',  art: 'phonics-u', objArt: 'umbrella',     color: '#8B5CF6' },
    { id: 'phonics-v', letter: 'V', word: 'Van',       en: 'V · Van',       zh: 'V 面包车', speak: 'V, Van',       matchSpeak: 'V is for Van!',       art: 'phonics-v', objArt: 'van',          color: '#14B8A6' },
    { id: 'phonics-w', letter: 'W', word: 'Whale',     en: 'W · Whale',     zh: 'W 鲸鱼',   speak: 'W, Whale',     matchSpeak: 'W is for Whale!',     art: 'phonics-w', objArt: 'whale',        color: '#0EA5E9' },
    { id: 'phonics-x', letter: 'X', word: 'Xylophone', en: 'X · Xylophone', zh: 'X 木琴',   speak: 'X, Xylophone', matchSpeak: 'X is for Xylophone!', art: 'phonics-x', objArt: 'xylophone',    color: '#EF4444' },
    { id: 'phonics-y', letter: 'Y', word: 'Yo-yo',     en: 'Y · Yo-yo',     zh: 'Y 溜溜球', speak: 'Y, Yo-yo',     matchSpeak: 'Y is for Yo-yo!',     art: 'phonics-y', objArt: 'yoyo',         color: '#F59E0B' },
    { id: 'phonics-z', letter: 'Z', word: 'Zebra',     en: 'Z · Zebra',     zh: 'Z 斑马',   speak: 'Z, Zebra',     matchSpeak: 'Z is for Zebra!',     art: 'phonics-z', objArt: 'zebra',        color: '#22C55E' }
  ];

  var THEMES = {
    boy: {
      id: 'boy',
      themeColor: '#38BDF8',
      heroName: '小宇探险',
      buddyName: '小恐龙 Rex',
      buddyArt: 'rex',
      heroArt: 'boy-hero',
      tprArt: 'tpr-boy',
      worldBannerTag: '🦖 恐龙探险英语岛 · 18关完整版',
      greetingEn: "Hi! I'm Rex! Let's go!",
      greetingZh: '你好呀！我是小恐龙 Rex，一起闯关学英语！',
      countTokenArt: 'dino-egg',
      countTokenName: '恐龙蛋',
      victorySound: 'rocket',
      worlds: [
        { id: 'w1', title: '🏝️ 第一岛：启蒙恐龙湾', badge: 'S1 基础认知', levels: [1, 2, 3, 4] },
        { id: 'w2', title: '🌊 第二岛：自然生活谷', badge: 'S1 生活与海洋', levels: [5, 6, 7, 8, 9] },
        { id: 'w3', title: '🚀 第三岛：恐龙太空基地', badge: '男孩专属主题', levels: [10, 11] },
        { id: 'w4', title: '🔤 第四岛：自然拼读 A-Z', badge: '26字母完整拼读', isPhonicsWorld: true, levels: [12, 13, 14, 15, 16] },
        { id: 'w5', title: '🏆 第五岛：超级冠军营', badge: 'S2 造句与毕业', levels: [17, 18] }
      ]
    },
    girl: {
      id: 'girl',
      themeColor: '#F472B6',
      heroName: '小朵魔法',
      buddyName: '独角兽 Luna',
      buddyArt: 'luna',
      heroArt: 'girl-hero',
      tprArt: 'tpr-girl',
      worldBannerTag: '🦄 独角兽魔法花园 · 18关完整版',
      greetingEn: "Hi! I'm Luna! Let's play!",
      greetingZh: '你好呀！我是独角兽 Luna，一起施展英语魔法！',
      countTokenArt: 'magic-star',
      countTokenName: '魔法星',
      victorySound: 'magic',
      worlds: [
        { id: 'w1', title: '🌸 第一岛：彩虹花花园', badge: 'S1 基础认知', levels: [1, 2, 3, 4] },
        { id: 'w2', title: '🐚 第二岛：奇趣自然谷', badge: 'S1 生活与海洋', levels: [5, 6, 7, 8, 9] },
        { id: 'w3', title: '🏰 第三岛：魔法星城堡', badge: '女孩专属主题', levels: [10, 11] },
        { id: 'w4', title: '🔤 第四岛：字母魔法学院 A-Z', badge: '26字母完整拼读', isPhonicsWorld: true, levels: [12, 13, 14, 15, 16] },
        { id: 'w5', title: '👑 第五岛：梦幻云之国', badge: 'S2 造句与毕业', levels: [17, 18] }
      ]
    }
  };

  function getLevelsForMode(mode) {
    var isBoy = mode === 'boy';

    return [
      /* ==================== WORLD 1: FOUNDATION (1-4) ==================== */
      /* LEVEL 1: Colors (S1 U5) */
      {
        id: 1,
        titleZh: '缤纷颜色',
        titleEn: 'Colors',
        icon: isBoy ? 'blue' : 'pink',
        zebraRef: 'S1 U5',
        findChoices: 2,
        miniGame: 'bubbles',
        miniTitle: isBoy ? '戳破太空彩色泡泡' : '戳破彩虹魔法泡泡',
        speakPhrase: isBoy ? 'I see blue!' : 'I see pink!',
        speakZh: isBoy ? '我看到了蓝色！' : '我看到了粉色！',
        speakArt: isBoy ? 'blue' : 'pink',
        sticker: { art: isBoy ? 'blue' : 'pink', name: isBoy ? '蓝宝石颜色徽章' : '粉嫩彩虹徽章', speak: isBoy ? 'Blue!' : 'Pink!' },
        words: [
          { id: 'red', en: 'Red', zh: '红色', speak: 'Red', art: 'red' },
          { id: 'blue', en: 'Blue', zh: '蓝色', speak: 'Blue', art: 'blue' },
          { id: 'yellow', en: 'Yellow', zh: '黄色', speak: 'Yellow', art: 'yellow' },
          { id: 'green', en: 'Green', zh: '绿色', speak: 'Green', art: 'green' },
          { id: isBoy ? 'orange' : 'pink', en: isBoy ? 'Orange' : 'Pink', zh: isBoy ? '橙色' : '粉色', speak: isBoy ? 'Orange' : 'Pink', art: isBoy ? 'orange' : 'pink' },
          { id: 'purple', en: 'Purple', zh: '紫色', speak: 'Purple', art: 'purple' }
        ]
      },

      /* LEVEL 2: Numbers 1-5 */
      {
        id: 2,
        titleZh: '数字乐园 1-5',
        titleEn: 'Numbers',
        icon: 'three',
        zebraRef: 'S1/S2 数字',
        findChoices: 2,
        miniGame: 'count',
        miniTitle: isBoy ? '数一数恐龙蛋' : '数一数魔法小星星',
        speakPhrase: 'One, two, three!',
        speakZh: '一、二、三！',
        speakArt: 'three',
        sticker: { art: isBoy ? 'dino-egg' : 'magic-star', name: isBoy ? '神秘恐龙蛋' : '许愿魔法星', speak: 'One, two, three!' },
        words: [
          { id: 'one', en: 'One', zh: '数字 1', speak: 'One', art: 'one', count: 1 },
          { id: 'two', en: 'Two', zh: '数字 2', speak: 'Two', art: 'two', count: 2 },
          { id: 'three', en: 'Three', zh: '数字 3', speak: 'Three', art: 'three', count: 3 },
          { id: 'four', en: 'Four', zh: '数字 4', speak: 'Four', art: 'four', count: 4 },
          { id: 'five', en: 'Five', zh: '数字 5', speak: 'Five', art: 'five', count: 5 }
        ]
      },

      /* LEVEL 3: Yummy Fruits (S1 U4) */
      {
        id: 3,
        titleZh: '美味水果',
        titleEn: 'Yummy Fruits',
        icon: 'apple',
        zebraRef: 'S1 U4',
        findChoices: 3,
        miniGame: 'feed',
        miniTitle: isBoy ? '喂小恐龙吃水果' : '喂独角兽吃水果',
        speakPhrase: 'I like apples!',
        speakZh: '我喜欢苹果！',
        speakArt: 'apple',
        sticker: { art: 'strawberry', name: '甜蜜草莓贴纸', speak: 'Strawberry! Yummy!' },
        words: [
          { id: 'apple', en: 'Apple', zh: '苹果', speak: 'Apple', art: 'apple' },
          { id: 'banana', en: 'Banana', zh: '香蕉', speak: 'Banana', art: 'banana' },
          { id: 'orange-fruit', en: 'Orange', zh: '橙子', speak: 'Orange', art: 'orange-fruit' },
          { id: 'grape', en: 'Grape', zh: '葡萄', speak: 'Grape', art: 'grape' },
          { id: 'strawberry', en: 'Strawberry', zh: '草莓', speak: 'Strawberry', art: 'strawberry' },
          { id: 'watermelon', en: 'Watermelon', zh: '西瓜', speak: 'Watermelon', art: 'watermelon' }
        ]
      },

      /* LEVEL 4: My Family (NEW Zebra S1 U2) */
      {
        id: 4,
        titleZh: '我的家庭',
        titleEn: 'My Family',
        icon: 'family',
        zebraRef: 'S1 U2',
        findChoices: 3,
        miniGame: 'feed',
        miniTitle: '和家人打招呼',
        speakPhrase: 'I love my family!',
        speakZh: '我爱我的家人！',
        speakArt: 'family',
        sticker: { art: 'family', name: '幸福一家人贴纸', speak: 'I love my family!' },
        words: [
          { id: 'daddy', en: 'Daddy', zh: '爸爸', speak: 'Daddy', art: 'daddy' },
          { id: 'mommy', en: 'Mommy', zh: '妈妈', speak: 'Mommy', art: 'mommy' },
          { id: 'baby', en: 'Baby', zh: '小宝宝', speak: 'Baby', art: 'baby' },
          { id: 'brother', en: 'Brother', zh: '哥哥/弟弟', speak: 'Brother', art: 'brother' },
          { id: 'sister', en: 'Sister', zh: '姐姐/妹妹', speak: 'Sister', art: 'sister' },
          { id: 'family', en: 'Family', zh: '一家人', speak: 'Family', art: 'family' }
        ]
      },

      /* ==================== WORLD 2: DAILY LIFE & NATURE (5-9) ==================== */
      /* LEVEL 5: Cute Animals (S1 U3/U6) */
      {
        id: 5,
        titleZh: '可爱动物',
        titleEn: 'Animals',
        icon: isBoy ? 'dog' : 'rabbit',
        zebraRef: 'S1 U3/U6',
        findChoices: 3,
        miniGame: 'feed',
        miniTitle: '邀请动物好朋友',
        speakPhrase: isBoy ? 'It is a cute dog!' : 'It is a cute rabbit!',
        speakZh: isBoy ? '这是一只可爱的小狗！' : '这是一只可爱的小白兔！',
        speakArt: isBoy ? 'dog' : 'rabbit',
        sticker: { art: isBoy ? 'elephant' : 'rabbit', name: isBoy ? '大力小象' : '软萌小白兔', speak: isBoy ? 'Elephant!' : 'Rabbit!' },
        words: [
          { id: 'cat', en: 'Cat', zh: '小猫', speak: 'Cat', art: 'cat' },
          { id: 'dog', en: 'Dog', zh: '小狗', speak: 'Dog', art: 'dog' },
          { id: 'duck', en: 'Duck', zh: '小鸭', speak: 'Duck', art: 'duck' },
          { id: 'rabbit', en: 'Rabbit', zh: '兔子', speak: 'Rabbit', art: 'rabbit' },
          { id: 'elephant', en: 'Elephant', zh: '大象', speak: 'Elephant', art: 'elephant' },
          { id: 'bear', en: 'Bear', zh: '小熊', speak: 'Bear', art: 'bear' }
        ]
      },

      /* LEVEL 6: My Body TPR (S1 U1) */
      {
        id: 6,
        titleZh: '我的身体',
        titleEn: 'My Body',
        icon: 'head',
        zebraRef: 'S1 U1 TPR',
        findChoices: 3,
        miniGame: 'body',
        miniTitle: 'TPR 摸一摸身体部位',
        speakPhrase: 'Touch your nose!',
        speakZh: '摸摸你的小鼻子！',
        speakArt: 'nose',
        sticker: { art: 'hands', name: '活力小能手徽章', speak: 'Touch your nose!' },
        words: [
          { id: 'head', en: 'Head', zh: '头', speak: 'Head', art: 'head' },
          { id: 'eyes', en: 'Eyes', zh: '眼睛', speak: 'Eyes', art: 'eyes' },
          { id: 'ears', en: 'Ears', zh: '耳朵', speak: 'Ears', art: 'ears' },
          { id: 'nose', en: 'Nose', zh: '鼻子', speak: 'Nose', art: 'nose' },
          { id: 'mouth', en: 'Mouth', zh: '嘴巴', speak: 'Mouth', art: 'mouth' },
          { id: 'hands', en: 'Hands', zh: '小手', speak: 'Hands', art: 'hands' }
        ]
      },

      /* LEVEL 7: Daily Clothes (NEW Zebra S1 U8) */
      {
        id: 7,
        titleZh: '日常衣物',
        titleEn: 'Clothes',
        icon: 'hat',
        zebraRef: 'S1 U8',
        findChoices: 3,
        miniGame: 'bubbles',
        miniTitle: '戳破小衣橱泡泡',
        speakPhrase: 'Put on your hat!',
        speakZh: '戴上你的小帽子！',
        speakArt: 'hat',
        sticker: { art: 'shoes', name: '闪亮小跑鞋贴纸', speak: 'Put on your shoes!' },
        words: [
          { id: 'hat', en: 'Hat', zh: '帽子', speak: 'Hat', art: 'hat' },
          { id: 'shoes', en: 'Shoes', zh: '鞋子', speak: 'Shoes', art: 'shoes' },
          { id: 'socks', en: 'Socks', zh: '袜子', speak: 'Socks', art: 'socks' },
          { id: 'shirt', en: 'Shirt', zh: 'T恤衫', speak: 'Shirt', art: 'shirt' },
          { id: 'coat', en: 'Coat', zh: '外套', speak: 'Coat', art: 'coat' },
          { id: 'pants', en: 'Pants', zh: '裤子', speak: 'Pants', art: 'pants' }
        ]
      },

      /* LEVEL 8: Nature & Weather (NEW Zebra S1 U9) */
      {
        id: 8,
        titleZh: '自然天气',
        titleEn: 'Weather',
        icon: 'sun',
        zebraRef: 'S1 U9',
        findChoices: 3,
        miniGame: 'bubbles',
        miniTitle: '戳破云朵天气泡泡',
        speakPhrase: 'Look at the sun!',
        speakZh: '快看大太阳！',
        speakArt: 'sun',
        sticker: { art: 'sun', name: '暖阳小太阳贴纸', speak: 'Sunny day!' },
        words: [
          { id: 'sun', en: 'Sun', zh: '太阳', speak: 'Sun', art: 'sun' },
          { id: 'rain', en: 'Rain', zh: '小雨', speak: 'Rain', art: 'rain' },
          { id: 'cloud', en: 'Cloud', zh: '白云', speak: 'Cloud', art: 'cloud' },
          { id: 'snow', en: 'Snow', zh: '雪花', speak: 'Snow', art: 'snow' },
          { id: 'wind', en: 'Wind', zh: '微风', speak: 'Wind', art: 'wind' },
          { id: 'tree', en: 'Tree', zh: '大树', speak: 'Tree', art: 'tree' }
        ]
      },

      /* LEVEL 9: Ocean World (NEW Zebra S1 U10) */
      {
        id: 9,
        titleZh: '海洋世界',
        titleEn: 'Ocean World',
        icon: 'whale',
        zebraRef: 'S1 U10',
        findChoices: 4,
        miniGame: 'bubbles',
        miniTitle: '海底吐泡泡大冒险',
        speakPhrase: 'Swim like a fish!',
        speakZh: '像小鱼一样游呀游！',
        speakArt: 'whale',
        sticker: { art: 'octopus', name: '萌萌小章鱼贴纸', speak: 'Ocean friends!' },
        words: [
          { id: 'fish', en: 'Fish', zh: '小鱼', speak: 'Fish', art: 'fish' },
          { id: 'shark', en: 'Shark', zh: '鲨鱼', speak: 'Shark', art: 'shark' },
          { id: 'whale', en: 'Whale', zh: '鲸鱼', speak: 'Whale', art: 'whale' },
          { id: 'crab', en: 'Crab', zh: '螃蟹', speak: 'Crab', art: 'crab' },
          { id: 'starfish', en: 'Starfish', zh: '海星', speak: 'Starfish', art: 'starfish' },
          { id: 'octopus', en: 'Octopus', zh: '章鱼', speak: 'Octopus', art: 'octopus' }
        ]
      },

      /* ==================== WORLD 3: BOY / GIRL EXCLUSIVE (10-11) ==================== */
      /* LEVEL 10: DIFFERENTIATED INTEREST LEVEL A */
      isBoy ? {
        id: 10,
        titleZh: '酷炫交通工具',
        titleEn: 'Vehicles',
        icon: 'car',
        zebraRef: 'S1 U11 专属关',
        exclusiveTag: '男孩专属',
        findChoices: 3,
        miniGame: 'bubbles',
        miniTitle: '点亮酷炫车队泡泡',
        speakPhrase: 'I see a red car!',
        speakZh: '我看到一辆红色小汽车！',
        speakArt: 'car',
        sticker: { art: 'firetruck', name: '酷炫消防车', speak: 'Fire truck!' },
        words: [
          { id: 'car', en: 'Car', zh: '小汽车', speak: 'Car', art: 'car' },
          { id: 'bus', en: 'Bus', zh: '公交车', speak: 'Bus', art: 'bus' },
          { id: 'train', en: 'Train', zh: '小火车', speak: 'Train', art: 'train' },
          { id: 'plane', en: 'Plane', zh: '大飞机', speak: 'Plane', art: 'plane' },
          { id: 'rocket', en: 'Rocket', zh: '小火箭', speak: 'Rocket', art: 'rocket' },
          { id: 'firetruck', en: 'Fire truck', zh: '消防车', speak: 'Fire truck', art: 'firetruck' }
        ]
      } : {
        id: 10,
        titleZh: '魔法花园',
        titleEn: 'Magic Garden',
        icon: 'flower',
        zebraRef: 'S1 专属拓展',
        exclusiveTag: '女孩专属',
        findChoices: 3,
        miniGame: 'bubbles',
        miniTitle: '点亮魔法花园泡泡',
        speakPhrase: 'Look! A pretty flower!',
        speakZh: '快看！一朵漂亮的花！',
        speakArt: 'flower',
        sticker: { art: 'butterfly', name: '梦幻彩蝶贴纸', speak: 'Butterfly!' },
        words: [
          { id: 'flower', en: 'Flower', zh: '花朵', speak: 'Flower', art: 'flower' },
          { id: 'butterfly', en: 'Butterfly', zh: '蝴蝶', speak: 'Butterfly', art: 'butterfly' },
          { id: 'rainbow', en: 'Rainbow', zh: '彩虹', speak: 'Rainbow', art: 'rainbow' },
          { id: 'crown', en: 'Crown', zh: '皇冠', speak: 'Crown', art: 'crown' },
          { id: 'dress', en: 'Dress', zh: '连衣裙', speak: 'Dress', art: 'dress' },
          { id: 'castle', en: 'Castle', zh: '城堡', speak: 'Castle', art: 'castle' }
        ]
      },

      /* LEVEL 11: DIFFERENTIATED INTEREST LEVEL B */
      isBoy ? {
        id: 11,
        titleZh: '恐龙与太空',
        titleEn: 'Dino & Space',
        icon: 'rocket',
        zebraRef: '兴趣拓展关',
        exclusiveTag: '男孩专属',
        findChoices: 4,
        miniGame: 'bubbles',
        miniTitle: '太空星球大冒险',
        speakPhrase: 'Go, green dinosaur!',
        speakZh: '冲呀，绿色小恐龙！',
        speakArt: 'dinosaur',
        sticker: { art: 'robot', name: '机甲小机器人', speak: 'Robot!' },
        words: [
          { id: 'dinosaur', en: 'Dinosaur', zh: '恐龙', speak: 'Dinosaur', art: 'dinosaur' },
          { id: 'robot', en: 'Robot', zh: '机器人', speak: 'Robot', art: 'robot' },
          { id: 'planet', en: 'Planet', zh: '星球', speak: 'Planet', art: 'planet' },
          { id: 'star', en: 'Star', zh: '星星', speak: 'Star', art: 'star' },
          { id: 'moon', en: 'Moon', zh: '月亮', speak: 'Moon', art: 'moon' },
          { id: 'astronaut', en: 'Astronaut', zh: '宇航员', speak: 'Astronaut', art: 'astronaut' }
        ]
      } : {
        id: 11,
        titleZh: '梦幻童话',
        titleEn: 'Fairytale',
        icon: 'unicorn',
        zebraRef: '兴趣拓展关',
        exclusiveTag: '女孩专属',
        findChoices: 4,
        miniGame: 'bubbles',
        miniTitle: '点亮童话梦幻泡泡',
        speakPhrase: 'Magic unicorn star!',
        speakZh: '闪闪发亮的独角兽星星！',
        speakArt: 'unicorn',
        sticker: { art: 'cake', name: '公主草莓蛋糕', speak: 'Cake! Yummy!' },
        words: [
          { id: 'unicorn', en: 'Unicorn', zh: '独角兽', speak: 'Unicorn', art: 'unicorn' },
          { id: 'wand', en: 'Wand', zh: '魔法棒', speak: 'Magic wand', art: 'wand' },
          { id: 'star', en: 'Star', zh: '星星', speak: 'Star', art: 'star' },
          { id: 'cake', en: 'Cake', zh: '蛋糕', speak: 'Cake', art: 'cake' },
          { id: 'ribbon', en: 'Ribbon', zh: '蝴蝶结', speak: 'Ribbon', art: 'ribbon' },
          { id: 'kitten', en: 'Kitten', zh: '小奶猫', speak: 'Kitten', art: 'kitten' }
        ]
      },

      /* ==================== WORLD 4: COMPLETE PHONICS A-Z (12-16) ==================== */
      /* LEVEL 12: Phonics A-E */
      {
        id: 12,
        titleZh: '自然拼读 A-E',
        titleEn: 'Phonics A-E',
        icon: 'phonics-a',
        zebraRef: 'Phonics A-E',
        findChoices: 3,
        miniGame: 'phonics',
        miniTitle: '字母与图片找朋友',
        speakPhrase: 'A is for Apple!',
        speakZh: 'A 对应苹果 Apple！',
        speakArt: 'phonics-a',
        sticker: { art: 'phonics-a', name: '拼读星 A-E 勋章', speak: 'A, B, C, D, E!' },
        words: PHONICS_ALPHABET.slice(0, 5)
      },

      /* LEVEL 13: Phonics F-J */
      {
        id: 13,
        titleZh: '自然拼读 F-J',
        titleEn: 'Phonics F-J',
        icon: 'phonics-f',
        zebraRef: 'Phonics F-J',
        findChoices: 3,
        miniGame: 'phonics',
        miniTitle: '字母与图片找朋友',
        speakPhrase: 'I is for Ice cream!',
        speakZh: 'I 对应冰淇淋 Ice cream！',
        speakArt: 'icecream',
        sticker: { art: 'icecream', name: '甜蜜拼读 F-J 勋章', speak: 'F, G, H, I, J!' },
        words: PHONICS_ALPHABET.slice(5, 10)
      },

      /* LEVEL 14: Phonics K-O */
      {
        id: 14,
        titleZh: '自然拼读 K-O',
        titleEn: 'Phonics K-O',
        icon: 'phonics-k',
        zebraRef: 'Phonics K-O',
        findChoices: 4,
        miniGame: 'phonics',
        miniTitle: '字母与图片找朋友',
        speakPhrase: 'L is for Lion!',
        speakZh: 'L 对应大狮子 Lion！',
        speakArt: 'lion',
        sticker: { art: 'lion', name: '勇猛小狮子 K-O 勋章', speak: 'K, L, M, N, O!' },
        words: PHONICS_ALPHABET.slice(10, 15)
      },

      /* LEVEL 15: Phonics P-T */
      {
        id: 15,
        titleZh: '自然拼读 P-T',
        titleEn: 'Phonics P-T',
        icon: 'phonics-p',
        zebraRef: 'Phonics P-T',
        findChoices: 4,
        miniGame: 'phonics',
        miniTitle: '字母与图片找朋友',
        speakPhrase: 'R is for Rabbit!',
        speakZh: 'R 对应小白兔 Rabbit！',
        speakArt: 'phonics-r',
        sticker: { art: isBoy ? 'train' : 'queen', name: '拼读达人 P-T 勋章', speak: 'P, Q, R, S, T!' },
        words: PHONICS_ALPHABET.slice(15, 20)
      },

      /* LEVEL 16: Phonics U-Z */
      {
        id: 16,
        titleZh: '自然拼读 U-Z',
        titleEn: 'Phonics U-Z',
        icon: 'phonics-z',
        zebraRef: 'Phonics U-Z',
        findChoices: 4,
        miniGame: 'phonics',
        miniTitle: '字母与图片找朋友',
        speakPhrase: 'Z is for Zebra!',
        speakZh: 'Z 对应小斑马 Zebra！',
        speakArt: 'zebra',
        sticker: { art: 'zebra', name: '小斑马 26 字母毕业章', speak: 'Z is for Zebra! Awesome!' },
        words: PHONICS_ALPHABET.slice(20, 26)
      },

      /* ==================== WORLD 5: SENTENCES & GRAND PARTY (17-18) ==================== */
      /* LEVEL 17: Magic Sentences (Zebra S2 Sentences) */
      {
        id: 17,
        titleZh: '启蒙小句型',
        titleEn: 'Sentences',
        icon: 'sentence-book',
        zebraRef: 'S2 核心句型',
        findChoices: 3,
        miniGame: 'sentence',
        miniTitle: '魔法造句小剧场',
        speakPhrase: isBoy ? 'I like the blue rocket!' : 'I like the pink crown!',
        speakZh: isBoy ? '我喜欢蓝色的火箭！' : '我喜欢粉色的皇冠！',
        speakArt: isBoy ? 'rocket' : 'crown',
        sticker: { art: isBoy ? 'rocket' : 'wand', name: isBoy ? '冲天火箭贴纸' : '星光魔法棒', speak: isBoy ? 'I like rockets!' : 'Magic wand!' },
        words: isBoy ? [
          { id: 'car', en: 'Red Car', zh: '红色小汽车', speak: 'I see a red car', art: 'car' },
          { id: 'rocket', en: 'Rocket', zh: '小火箭', speak: 'I like the rocket', art: 'rocket' },
          { id: 'apple', en: 'Apple', zh: '苹果', speak: 'I like apples', art: 'apple' },
          { id: 'dog', en: 'Dog', zh: '小狗', speak: 'It is a cute dog', art: 'dog' }
        ] : [
          { id: 'flower', en: 'Flower', zh: '花朵', speak: 'I see a pink flower', art: 'flower' },
          { id: 'crown', en: 'Crown', zh: '皇冠', speak: 'I like the crown', art: 'crown' },
          { id: 'strawberry', en: 'Strawberry', zh: '草莓', speak: 'I like strawberries', art: 'strawberry' },
          { id: 'rabbit', en: 'Rabbit', zh: '兔子', speak: 'It is a cute rabbit', art: 'rabbit' }
        ],
        sentences: isBoy ? [
          { prefix: 'I see a', suffix: '!', targetId: 'car', fullEn: 'I see a red car!', zh: '我看到一辆红色小汽车！', choices: ['car', 'apple', 'dog'] },
          { prefix: 'I like', suffix: '!', targetId: 'apple', fullEn: 'I like apples!', zh: '我喜欢吃苹果！', choices: ['rocket', 'apple', 'car'] },
          { prefix: 'Look! A', suffix: '!', targetId: 'rocket', fullEn: 'Look! A rocket!', zh: '快看！一艘火箭！', choices: ['dog', 'rocket', 'apple'] },
          { prefix: 'It is a', suffix: '!', targetId: 'dog', fullEn: 'It is a dog!', zh: '这是一只小狗！', choices: ['car', 'dog', 'rocket'] }
        ] : [
          { prefix: 'I see a', suffix: '!', targetId: 'flower', fullEn: 'I see a pink flower!', zh: '我看到一朵粉色的花！', choices: ['flower', 'strawberry', 'rabbit'] },
          { prefix: 'I like', suffix: '!', targetId: 'strawberry', fullEn: 'I like strawberries!', zh: '我喜欢吃草莓！', choices: ['crown', 'strawberry', 'flower'] },
          { prefix: 'Look! A', suffix: '!', targetId: 'crown', fullEn: 'Look! A crown!', zh: '快看！一顶皇冠！', choices: ['rabbit', 'crown', 'strawberry'] },
          { prefix: 'It is a', suffix: '!', targetId: 'rabbit', fullEn: 'It is a rabbit!', zh: '这是一只小白兔！', choices: ['flower', 'rabbit', 'crown'] }
        ]
      },

      /* LEVEL 18: Grand Graduation Party */
      {
        id: 18,
        titleZh: '终极闯关派对',
        titleEn: 'Grand Party',
        icon: isBoy ? 'trophy' : 'crown',
        zebraRef: 'S1+S2+A-Z 总复习',
        exclusiveTag: '终极大奖',
        findChoices: 4,
        miniGame: 'sentence',
        miniTitle: isBoy ? '冠军火箭发射挑战' : '彩虹城堡加冕挑战',
        speakPhrase: 'I am a superstar!',
        speakZh: '我是英语超级小明星！',
        speakArt: isBoy ? 'trophy' : 'crown',
        sticker: { art: isBoy ? 'trophy' : 'crown', name: isBoy ? '超级探险冠军杯' : '梦幻星光大皇冠', speak: 'I am a superstar!' },
        words: isBoy ? [
          { id: 'dinosaur', en: 'Dinosaur', zh: '恐龙', speak: 'Dinosaur', art: 'dinosaur' },
          { id: 'whale', en: 'Whale', zh: '鲸鱼', speak: 'Whale', art: 'whale' },
          { id: 'zebra', en: 'Zebra', zh: '斑马', speak: 'Zebra', art: 'zebra' },
          { id: 'train', en: 'Train', zh: '小火车', speak: 'Train', art: 'train' },
          { id: 'sun', en: 'Sun', zh: '太阳', speak: 'Sun', art: 'sun' },
          { id: 'star', en: 'Star', zh: '星星', speak: 'Star', art: 'star' }
        ] : [
          { id: 'unicorn', en: 'Unicorn', zh: '独角兽', speak: 'Unicorn', art: 'unicorn' },
          { id: 'rainbow', en: 'Rainbow', zh: '彩虹', speak: 'Rainbow', art: 'rainbow' },
          { id: 'zebra', en: 'Zebra', zh: '斑马', speak: 'Zebra', art: 'zebra' },
          { id: 'castle', en: 'Castle', zh: '城堡', speak: 'Castle', art: 'castle' },
          { id: 'sun', en: 'Sun', zh: '太阳', speak: 'Sun', art: 'sun' },
          { id: 'cake', en: 'Cake', zh: '蛋糕', speak: 'Cake', art: 'cake' }
        ],
        sentences: isBoy ? [
          { prefix: 'I see a', suffix: '!', targetId: 'dinosaur', fullEn: 'I see a dinosaur!', zh: '我看到一只恐龙！', choices: ['dinosaur', 'whale', 'zebra'] },
          { prefix: 'Swim, big', suffix: '!', targetId: 'whale', fullEn: 'Swim, big whale!', zh: '游呀，大鲸鱼！', choices: ['train', 'whale', 'sun'] },
          { prefix: 'Z is for', suffix: '!', targetId: 'zebra', fullEn: 'Z is for Zebra!', zh: 'Z 对应小斑马！', choices: ['zebra', 'star', 'dinosaur'] },
          { prefix: 'Look at the', suffix: '!', targetId: 'sun', fullEn: 'Look at the sun!', zh: '快看大太阳！', choices: ['sun', 'train', 'whale'] }
        ] : [
          { prefix: 'I see a', suffix: '!', targetId: 'unicorn', fullEn: 'I see a unicorn!', zh: '我看到一只独角兽！', choices: ['unicorn', 'castle', 'zebra'] },
          { prefix: 'I like', suffix: '!', targetId: 'cake', fullEn: 'I like cake!', zh: '我喜欢吃蛋糕！', choices: ['rainbow', 'cake', 'sun'] },
          { prefix: 'Z is for', suffix: '!', targetId: 'zebra', fullEn: 'Z is for Zebra!', zh: 'Z 对应小斑马！', choices: ['zebra', 'unicorn', 'rainbow'] },
          { prefix: 'Welcome to the', suffix: '!', targetId: 'castle', fullEn: 'Welcome to the castle!', zh: '欢迎来到城堡！', choices: ['castle', 'cake', 'sun'] }
        ]
      }
    ];
  }

  global.ZebraData = {
    THEMES: THEMES,
    PHONICS_ALPHABET: PHONICS_ALPHABET,
    getLevelsForMode: getLevelsForMode
  };
})(window);
