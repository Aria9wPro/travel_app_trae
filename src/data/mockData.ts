export interface Place {
  id: string;
  name: string;
  duration: number; // in hours
  x: number;
  y: number;
  type: 'attraction' | 'restaurant' | 'hotel' | 'rest';
  description?: string;
  rating?: number;
  openTime?: number; // in minutes from midnight, e.g., 480 for 08:00
  closeTime?: number; // in minutes from midnight, e.g., 1080 for 18:00
  imageUrl?: string;
}

export interface CityData {
  id: string;
  name: string;
  attractions: Place[];
  restaurants: Place[];
  hotels: Place[];
}

const getImg = (id: string) => `https://picsum.photos/seed/${id}/300/200`;

export const citiesData: Record<string, CityData> = {
  shanghai: {
    id: 'shanghai',
    name: '上海',
    hotels: [
      { id: 'shh1', name: '和平饭店 (Fairmont Peace Hotel)', duration: 0, x: 0, y: 0, type: 'hotel', rating: 4.9, imageUrl: getImg('shh1') },
      { id: 'shh2', name: '上海半岛酒店 (The Peninsula)', duration: 0, x: 0.5, y: -0.5, type: 'hotel', rating: 4.8, imageUrl: getImg('shh2') },
      { id: 'shh3', name: '静安香格里拉大酒店', duration: 0, x: -4, y: 1, type: 'hotel', rating: 4.8, imageUrl: getImg('shh3') },
    ],
    attractions: [
      { id: 'sh1', name: '外滩', duration: 2, x: 0, y: 0, type: 'attraction', rating: 4.8, openTime: 0, closeTime: 1440, imageUrl: getImg('sh1') },
      { id: 'sh2', name: '东方明珠', duration: 2, x: 2, y: 0, type: 'attraction', rating: 4.7, openTime: 540, closeTime: 1260, imageUrl: getImg('sh2') },
      { id: 'sh3', name: '豫园', duration: 2, x: 0, y: -1, type: 'attraction', rating: 4.6, openTime: 540, closeTime: 990, imageUrl: getImg('sh3') },
      { id: 'sh4', name: '南京路步行街', duration: 2, x: -1, y: 0, type: 'attraction', rating: 4.5, openTime: 0, closeTime: 1440, imageUrl: getImg('sh4') },
      { id: 'sh5', name: '上海博物馆', duration: 3, x: -2, y: -1, type: 'attraction', rating: 4.8, openTime: 540, closeTime: 1020, imageUrl: getImg('sh5') },
      { id: 'sh6', name: '新天地', duration: 2, x: -1, y: -2, type: 'attraction', rating: 4.6, openTime: 0, closeTime: 1440, imageUrl: getImg('sh6') },
      { id: 'sh7', name: '静安寺', duration: 1.5, x: -4, y: 1, type: 'attraction', rating: 4.5, openTime: 450, closeTime: 1020, imageUrl: getImg('sh7') },
      { id: 'sh8', name: '田子坊', duration: 2, x: -2, y: -3, type: 'attraction', rating: 4.4, openTime: 0, closeTime: 1440, imageUrl: getImg('sh8') },
      { id: 'sh9', name: '迪士尼乐园', duration: 8, x: 15, y: -10, type: 'attraction', rating: 4.9, openTime: 510, closeTime: 1290, imageUrl: getImg('sh9') },
      { id: 'sh10', name: '上海自然博物馆', duration: 3, x: -3, y: 2, type: 'attraction', rating: 4.7, openTime: 540, closeTime: 1020, imageUrl: getImg('sh10') },
      { id: 'sh11', name: '陆家嘴中心绿地', duration: 1, x: 2, y: -0.5, type: 'attraction', rating: 4.5, openTime: 0, closeTime: 1440, imageUrl: getImg('sh11') },
      { id: 'sh12', name: '中华艺术宫', duration: 3, x: -3, y: 2.5, type: 'attraction', rating: 4.8, openTime: 540, closeTime: 1020, imageUrl: getImg('sh12') },
      { id: 'sh13', name: '武康路历史文化名街', duration: 2, x: -5, y: -2, type: 'attraction', rating: 4.6, openTime: 0, closeTime: 1440, imageUrl: getImg('sh13') },
      { id: 'sh14', name: '黄浦江游船', duration: 1.5, x: 0.5, y: 0, type: 'attraction', rating: 4.7, openTime: 660, closeTime: 1320, imageUrl: getImg('sh14') },
      { id: 'sh15', name: '上海科技馆', duration: 3, x: 3, y: 3, type: 'attraction', rating: 4.6, openTime: 540, closeTime: 1020, imageUrl: getImg('sh15') },
    ],
    restaurants: [
      { id: 'shr1', name: '绿波廊', duration: 1.5, x: 0, y: -1, type: 'restaurant', rating: 4.5, openTime: 660, closeTime: 1260, imageUrl: getImg('shr1') },
      { id: 'shr2', name: '老正兴菜馆', duration: 1.5, x: -1, y: -0.5, type: 'restaurant', rating: 4.6, openTime: 660, closeTime: 1260, imageUrl: getImg('shr2') },
      { id: 'shr3', name: '和平饭店龙凤厅', duration: 2, x: 0, y: 0, type: 'restaurant', rating: 4.8, openTime: 690, closeTime: 1320, imageUrl: getImg('shr3') },
      { id: 'shr4', name: '建国328小馆', duration: 1.5, x: -2, y: -3, type: 'restaurant', rating: 4.7, openTime: 660, closeTime: 1290, imageUrl: getImg('shr4') },
      { id: 'shr5', name: '小杨生煎', duration: 1, x: -1, y: 0, type: 'restaurant', rating: 4.3, openTime: 390, closeTime: 1320, imageUrl: getImg('shr5') },
      { id: 'shr6', name: '大壶春 (早点)', duration: 1, x: -0.5, y: -0.5, type: 'restaurant', rating: 4.4, openTime: 390, closeTime: 1200, imageUrl: getImg('shr6') },
      { id: 'shr7', name: '光明邨大酒家 (早点)', duration: 1, x: -2, y: -1, type: 'restaurant', rating: 4.5, openTime: 420, closeTime: 1200, imageUrl: getImg('shr7') },
    ]
  },
  xian: {
    id: 'xian',
    name: '西安',
    hotels: [
      { id: 'xah1', name: '西安W酒店', duration: 0, x: 1, y: -3, type: 'hotel', rating: 4.9, imageUrl: getImg('xah1') },
      { id: 'xah2', name: '索菲特传奇酒店', duration: 0, x: 0, y: 1, type: 'hotel', rating: 4.8, imageUrl: getImg('xah2') },
      { id: 'xah3', name: '钟楼饭店', duration: 0, x: 0, y: 0.5, type: 'hotel', rating: 4.6, imageUrl: getImg('xah3') },
    ],
    attractions: [
      { id: 'xa1', name: '兵马俑', duration: 4, x: 15, y: 15, type: 'attraction', rating: 4.9, openTime: 510, closeTime: 1020, imageUrl: getImg('xa1') },
      { id: 'xa2', name: '西安城墙', duration: 3, x: 0, y: 0, type: 'attraction', rating: 4.7, openTime: 480, closeTime: 1320, imageUrl: getImg('xa2') },
      { id: 'xa3', name: '钟楼', duration: 1, x: 0, y: 0.5, type: 'attraction', rating: 4.6, openTime: 510, closeTime: 1290, imageUrl: getImg('xa3') },
      { id: 'xa4', name: '鼓楼', duration: 1, x: -0.2, y: 0.5, type: 'attraction', rating: 4.6, openTime: 510, closeTime: 1290, imageUrl: getImg('xa4') },
      { id: 'xa5', name: '回民街', duration: 2, x: -0.5, y: 0.6, type: 'attraction', rating: 4.5, openTime: 0, closeTime: 1440, imageUrl: getImg('xa5') },
      { id: 'xa6', name: '大雁塔', duration: 2, x: 2, y: -4, type: 'attraction', rating: 4.7, openTime: 480, closeTime: 1050, imageUrl: getImg('xa6') },
      { id: 'xa7', name: '陕西历史博物馆', duration: 3, x: 1.5, y: -3.5, type: 'attraction', rating: 4.8, openTime: 540, closeTime: 1050, imageUrl: getImg('xa7') },
      { id: 'xa8', name: '大唐芙蓉园', duration: 3, x: 2.5, y: -4.5, type: 'attraction', rating: 4.6, openTime: 540, closeTime: 1320, imageUrl: getImg('xa8') },
      { id: 'xa9', name: '华清宫', duration: 3, x: 12, y: 13, type: 'attraction', rating: 4.5, openTime: 450, closeTime: 1140, imageUrl: getImg('xa9') },
      { id: 'xa10', name: '小雁塔', duration: 1.5, x: 0.5, y: -2.5, type: 'attraction', rating: 4.5, openTime: 540, closeTime: 1080, imageUrl: getImg('xa10') },
      { id: 'xa11', name: '西安碑林博物馆', duration: 2, x: 0.5, y: -1, type: 'attraction', rating: 4.7, openTime: 480, closeTime: 1080, imageUrl: getImg('xa11') },
      { id: 'xa12', name: '大唐不夜城', duration: 3, x: 2, y: -4.5, type: 'attraction', rating: 4.9, openTime: 600, closeTime: 1440, imageUrl: getImg('xa12') },
      { id: 'xa13', name: '曲江海洋极地公园', duration: 3, x: 3, y: -5, type: 'attraction', rating: 4.4, openTime: 540, closeTime: 1080, imageUrl: getImg('xa13') },
      { id: 'xa14', name: '半坡博物馆', duration: 2, x: 6, y: 0, type: 'attraction', rating: 4.6, openTime: 480, closeTime: 1050, imageUrl: getImg('xa14') },
      { id: 'xa15', name: '骊山', duration: 3, x: 12, y: 12.5, type: 'attraction', rating: 4.5, openTime: 480, closeTime: 1080, imageUrl: getImg('xa15') },
    ],
    restaurants: [
      { id: 'xar1', name: '老米家泡馍', duration: 1.5, x: -0.5, y: 0.6, type: 'restaurant', rating: 4.6, openTime: 420, closeTime: 1260, imageUrl: getImg('xar1') },
      { id: 'xar2', name: '同盛祥', duration: 1.5, x: 0, y: 0.5, type: 'restaurant', rating: 4.7, openTime: 660, closeTime: 1260, imageUrl: getImg('xar2') },
      { id: 'xar3', name: '天下第一面', duration: 1.5, x: 2, y: -4, type: 'restaurant', rating: 4.5, openTime: 660, closeTime: 1260, imageUrl: getImg('xar3') },
      { id: 'xar4', name: '长安大牌档', duration: 2, x: 1, y: 0, type: 'restaurant', rating: 4.8, openTime: 660, closeTime: 1320, imageUrl: getImg('xar4') },
      { id: 'xar5', name: '定家小酥肉', duration: 1, x: -0.6, y: 0.5, type: 'restaurant', rating: 4.6, openTime: 600, closeTime: 1260, imageUrl: getImg('xar5') },
      { id: 'xar6', name: '刘纪迟肉夹馍 (早点)', duration: 1, x: -0.4, y: 0.6, type: 'restaurant', rating: 4.7, openTime: 360, closeTime: 1200, imageUrl: getImg('xar6') },
      { id: 'xar7', name: '李老三腊牛肉夹馍 (早点)', duration: 1, x: -0.5, y: 0.7, type: 'restaurant', rating: 4.8, openTime: 360, closeTime: 1200, imageUrl: getImg('xar7') },
    ]
  },
  paris: {
    id: 'paris',
    name: '巴黎',
    hotels: [
      { id: 'pah1', name: '巴黎丽兹酒店 (Ritz Paris)', duration: 0, x: -1, y: 1, type: 'hotel', rating: 4.9, imageUrl: getImg('pah1') },
      { id: 'pah2', name: '乔治五世四季酒店', duration: 0, x: -2, y: 1.5, type: 'hotel', rating: 4.8, imageUrl: getImg('pah2') },
      { id: 'pah3', name: '铂尔曼巴黎埃菲尔铁塔酒店', duration: 0, x: -3, y: 1, type: 'hotel', rating: 4.7, imageUrl: getImg('pah3') },
    ],
    attractions: [
      { id: 'pa1', name: '埃菲尔铁塔', duration: 2, x: -3, y: 1, type: 'attraction', rating: 4.8, openTime: 570, closeTime: 1380, imageUrl: getImg('pa1') },
      { id: 'pa2', name: '卢浮宫', duration: 4, x: 0, y: 0, type: 'attraction', rating: 4.9, openTime: 540, closeTime: 1080, imageUrl: getImg('pa2') },
      { id: 'pa3', name: '巴黎圣母院', duration: 1.5, x: 1, y: -1, type: 'attraction', rating: 4.7, openTime: 480, closeTime: 1110, imageUrl: getImg('pa3') },
      { id: 'pa4', name: '凯旋门', duration: 1.5, x: -4, y: 2, type: 'attraction', rating: 4.6, openTime: 600, closeTime: 1350, imageUrl: getImg('pa4') },
      { id: 'pa5', name: '香榭丽舍大街', duration: 2, x: -2, y: 1.5, type: 'attraction', rating: 4.5, openTime: 0, closeTime: 1440, imageUrl: getImg('pa5') },
      { id: 'pa6', name: '蒙马特高地 / 圣心大教堂', duration: 3, x: 0, y: 5, type: 'attraction', rating: 4.7, openTime: 360, closeTime: 1350, imageUrl: getImg('pa6') },
      { id: 'pa7', name: '奥赛博物馆', duration: 3, x: -1, y: 0, type: 'attraction', rating: 4.8, openTime: 570, closeTime: 1080, imageUrl: getImg('pa7') },
      { id: 'pa8', name: '卢森堡公园', duration: 2, x: 0, y: -2, type: 'attraction', rating: 4.6, openTime: 450, closeTime: 1200, imageUrl: getImg('pa8') },
      { id: 'pa9', name: '凡尔赛宫', duration: 6, x: -15, y: -5, type: 'attraction', rating: 4.8, openTime: 540, closeTime: 1050, imageUrl: getImg('pa9') },
      { id: 'pa10', name: '蓬皮杜中心', duration: 2, x: 0.5, y: 0.5, type: 'attraction', rating: 4.6, openTime: 660, closeTime: 1260, imageUrl: getImg('pa10') },
      { id: 'pa11', name: '巴黎歌剧院', duration: 2, x: -0.5, y: 1.5, type: 'attraction', rating: 4.7, openTime: 600, closeTime: 1020, imageUrl: getImg('pa11') },
      { id: 'pa12', name: '先贤祠', duration: 2, x: 0.5, y: -1.5, type: 'attraction', rating: 4.5, openTime: 600, closeTime: 1080, imageUrl: getImg('pa12') },
      { id: 'pa13', name: '塞纳河游船', duration: 1.5, x: -1, y: 0.5, type: 'attraction', rating: 4.8, openTime: 600, closeTime: 1320, imageUrl: getImg('pa13') },
      { id: 'pa14', name: '荣军院', duration: 2, x: -1.5, y: -1, type: 'attraction', rating: 4.6, openTime: 600, closeTime: 1080, imageUrl: getImg('pa14') },
      { id: 'pa15', name: '橘园美术馆', duration: 2, x: -1, y: 0.5, type: 'attraction', rating: 4.7, openTime: 540, closeTime: 1080, imageUrl: getImg('pa15') },
    ],
    restaurants: [
      { id: 'par1', name: 'Le Jules Verne', duration: 2, x: -3, y: 1, type: 'restaurant', rating: 4.8, openTime: 720, closeTime: 1380, imageUrl: getImg('par1') },
      { id: 'par2', name: 'Café de Flore', duration: 1.5, x: 0, y: -1, type: 'restaurant', rating: 4.6, openTime: 450, closeTime: 1380, imageUrl: getImg('par2') },
      { id: 'par3', name: 'Bouillon Chartier', duration: 1.5, x: 1, y: 2, type: 'restaurant', rating: 4.5, openTime: 690, closeTime: 1440, imageUrl: getImg('par3') },
      { id: 'par4', name: 'L\'Escargot Montorgueil', duration: 2, x: 1, y: 1, type: 'restaurant', rating: 4.7, openTime: 720, closeTime: 1380, imageUrl: getImg('par4') },
      { id: 'par5', name: 'Le Relais de l\'Entrecôte', duration: 1.5, x: -2, y: 1.5, type: 'restaurant', rating: 4.6, openTime: 720, closeTime: 1380, imageUrl: getImg('par5') },
      { id: 'par6', name: 'Angelina (早餐/甜点)', duration: 1, x: -1, y: 0.5, type: 'restaurant', rating: 4.7, openTime: 480, closeTime: 1140, imageUrl: getImg('par6') },
      { id: 'par7', name: 'Du Pain et des Idées (早餐)', duration: 1, x: 2, y: 2.5, type: 'restaurant', rating: 4.8, openTime: 420, closeTime: 1200, imageUrl: getImg('par7') },
    ]
  }
};