export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice: number;
  image: string;
  images: string[];
  category: string;
  sales: number;
  rating: number;
  tags: string[];
  specs: SpecGroup[];
  reviews: Review[];
  shop: string;
  description: string;
  isFlashSale?: boolean;
  coupon?: string;
}

export interface SpecGroup {
  name: string;
  options: string[];
}

export interface Review {
  id: string;
  user: string;
  avatar: string;
  rating: number;
  content: string;
  date: string;
  specs: string;
}

export const products: Product[] = [
  {
    id: "1",
    title: "2024新款轻薄羽绒服女中长款韩版修身白鸭绒冬装外套",
    price: 299,
    originalPrice: 899,
    image: "https://picsum.photos/seed/coat1/400/400",
    images: [
      "https://picsum.photos/seed/coat1/800/800",
      "https://picsum.photos/seed/coat2/800/800",
      "https://picsum.photos/seed/coat3/800/800",
      "https://picsum.photos/seed/coat4/800/800",
    ],
    category: "服饰",
    sales: 12580,
    rating: 4.8,
    tags: ["包邮", "7天无理由退换"],
    specs: [
      { name: "颜色", options: ["米白色", "黑色", "卡其色", "粉色"] },
      { name: "尺码", options: ["S", "M", "L", "XL", "XXL"] },
    ],
    reviews: [
      { id: "r1", user: "小***子", avatar: "https://picsum.photos/seed/a1/40/40", rating: 5, content: "衣服很轻很暖和，面料手感好，性价比很高！", date: "2024-01-15", specs: "米白色 M" },
      { id: "r2", user: "美***店", avatar: "https://picsum.photos/seed/a2/40/40", rating: 5, content: "第二次买了，质量一如既往的好，推荐！", date: "2024-01-12", specs: "黑色 L" },
      { id: "r3", user: "阳***光", avatar: "https://picsum.photos/seed/a3/40/40", rating: 4, content: "整体不错，就是袖口稍微有点紧", date: "2024-01-10", specs: "卡其色 XL" },
    ],
    shop: "时尚女装旗舰店",
    description: "精选优质白鸭绒填充，蓬松保暖。轻薄设计，穿着无负担。防风面料，有效抵御寒风侵袭。多色可选，百搭时尚。",
    isFlashSale: true,
    coupon: "满200减30",
  },
  {
    id: "2",
    title: "Apple iPhone 15 Pro Max 256GB 官方正品全新未拆封",
    price: 8999,
    originalPrice: 9999,
    image: "https://picsum.photos/seed/phone1/400/400",
    images: [
      "https://picsum.photos/seed/phone1/800/800",
      "https://picsum.photos/seed/phone2/800/800",
      "https://picsum.photos/seed/phone3/800/800",
    ],
    category: "数码",
    sales: 8920,
    rating: 4.9,
    tags: ["包邮", "正品保障", "7天无理由退换"],
    specs: [
      { name: "颜色", options: ["原色钛金属", "蓝色钛金属", "白色钛金属", "黑色钛金属"] },
      { name: "存储", options: ["256GB", "512GB", "1TB"] },
    ],
    reviews: [
      { id: "r4", user: "数***控", avatar: "https://picsum.photos/seed/a4/40/40", rating: 5, content: "正品无误，物流很快，包装完好！", date: "2024-01-18", specs: "原色钛金属 256GB" },
      { id: "r5", user: "极***客", avatar: "https://picsum.photos/seed/a5/40/40", rating: 5, content: "钛金属手感超好，拍照效果棒！", date: "2024-01-16", specs: "蓝色钛金属 512GB" },
    ],
    shop: "苹果官方旗舰店",
    description: "A17 Pro芯片，钛金属设计，4800万像素主摄，超强性能。",
  },
  {
    id: "3",
    title: "三只松鼠坚果大礼包 每日坚果混合装750g 年货送礼",
    price: 69.9,
    originalPrice: 128,
    image: "https://picsum.photos/seed/nuts1/400/400",
    images: [
      "https://picsum.photos/seed/nuts1/800/800",
      "https://picsum.photos/seed/nuts2/800/800",
      "https://picsum.photos/seed/nuts3/800/800",
    ],
    category: "美食",
    sales: 35600,
    rating: 4.7,
    tags: ["包邮", "30天保价"],
    specs: [
      { name: "规格", options: ["750g礼盒", "1.5kg礼盒", "2kg豪华礼盒"] },
    ],
    reviews: [
      { id: "r6", user: "吃***货", avatar: "https://picsum.photos/seed/a6/40/40", rating: 5, content: "过年送礼必备，包装大气，坚果新鲜！", date: "2024-01-20", specs: "750g礼盒" },
      { id: "r7", user: "零***食", avatar: "https://picsum.photos/seed/a7/40/40", rating: 4, content: "分量足，口味好，就是有点小贵", date: "2024-01-19", specs: "1.5kg礼盒" },
    ],
    shop: "三只松鼠旗舰店",
    description: "精选6种坚果，独立小包装，锁住新鲜。年货送礼佳品，体面又实在。",
    isFlashSale: true,
  },
  {
    id: "4",
    title: "兰蔻小黑瓶精华肌底液 100ml 修护保湿改善肤质",
    price: 799,
    originalPrice: 1080,
    image: "https://picsum.photos/seed/skincare1/400/400",
    images: [
      "https://picsum.photos/seed/skincare1/800/800",
      "https://picsum.photos/seed/skincare2/800/800",
      "https://picsum.photos/seed/skincare3/800/800",
    ],
    category: "美妆",
    sales: 18200,
    rating: 4.9,
    tags: ["包邮", "正品保障", "运费险"],
    specs: [
      { name: "规格", options: ["30ml", "50ml", "100ml"] },
    ],
    reviews: [
      { id: "r8", user: "美***颜", avatar: "https://picsum.photos/seed/a8/40/40", rating: 5, content: "用了一个月皮肤明显变好了，回购！", date: "2024-01-17", specs: "100ml" },
    ],
    shop: "兰蔻官方旗舰店",
    description: "二裂酵母发酵产物溶胞物，修护肌底，改善肌肤状态。",
    coupon: "满500减50",
  },
  {
    id: "5",
    title: "北欧简约实木餐桌 小户型折叠餐桌椅组合 家用饭桌",
    price: 459,
    originalPrice: 1299,
    image: "https://picsum.photos/seed/table1/400/400",
    images: [
      "https://picsum.photos/seed/table1/800/800",
      "https://picsum.photos/seed/table2/800/800",
      "https://picsum.photos/seed/table3/800/800",
    ],
    category: "家居",
    sales: 6890,
    rating: 4.6,
    tags: ["包邮", "包安装", "30天退换"],
    specs: [
      { name: "颜色", options: ["原木色", "胡桃色", "白色"] },
      { name: "尺寸", options: ["80cm折叠", "100cm折叠", "120cm"] },
    ],
    reviews: [
      { id: "r9", user: "家***居", avatar: "https://picsum.photos/seed/a9/40/40", rating: 5, content: "小户型福音！折叠起来很省空间，质量也不错", date: "2024-01-14", specs: "原木色 80cm折叠" },
      { id: "r10", user: "居***家", avatar: "https://picsum.photos/seed/a10/40/40", rating: 4, content: "安装简单，木头质感不错，就是有点重", date: "2024-01-11", specs: "胡桃色 100cm折叠" },
    ],
    shop: "宜家风格家居",
    description: "北欧极简风格，实木材质环保健康。折叠设计节省空间，适合小户型。",
    isFlashSale: true,
  },
  {
    id: "6",
    title: "Nike Air Force 1 空军一号经典低帮板鞋 男女同款",
    price: 549,
    originalPrice: 799,
    image: "https://picsum.photos/seed/shoes1/400/400",
    images: [
      "https://picsum.photos/seed/shoes1/800/800",
      "https://picsum.photos/seed/shoes2/800/800",
      "https://picsum.photos/seed/shoes3/800/800",
    ],
    category: "服饰",
    sales: 22300,
    rating: 4.8,
    tags: ["包邮", "正品保障", "7天无理由退换"],
    specs: [
      { name: "颜色", options: ["纯白", "黑白", "全黑"] },
      { name: "尺码", options: ["36", "37", "38", "39", "40", "41", "42", "43", "44"] },
    ],
    reviews: [
      { id: "r11", user: "球***鞋", avatar: "https://picsum.photos/seed/a11/40/40", rating: 5, content: "正品！比专柜便宜不少，开心！", date: "2024-01-20", specs: "纯白 42" },
      { id: "r12", user: "运***动", avatar: "https://picsum.photos/seed/a12/40/40", rating: 5, content: "百搭神器，怎么穿都好看", date: "2024-01-18", specs: "黑白 41" },
    ],
    shop: "Nike官方旗舰店",
    description: "经典Air Force 1，永不过时的潮流之选。优质皮革鞋面，舒适缓震。",
    coupon: "满400减40",
  },
  {
    id: "7",
    title: "小米14 Ultra 徕卡光学Summilux镜头 骁龙8Gen3",
    price: 5999,
    originalPrice: 6499,
    image: "https://picsum.photos/seed/xiaomi1/400/400",
    images: [
      "https://picsum.photos/seed/xiaomi1/800/800",
      "https://picsum.photos/seed/xiaomi2/800/800",
      "https://picsum.photos/seed/xiaomi3/800/800",
    ],
    category: "数码",
    sales: 5670,
    rating: 4.8,
    tags: ["包邮", "正品保障", "24期免息"],
    specs: [
      { name: "颜色", options: ["黑色", "白色", "蓝色"] },
      { name: "存储", options: ["256GB", "512GB", "1TB"] },
    ],
    reviews: [
      { id: "r13", user: "米***粉", avatar: "https://picsum.photos/seed/a13/40/40", rating: 5, content: "拍照真的太强了，徕卡色彩很棒", date: "2024-01-19", specs: "黑色 512GB" },
    ],
    shop: "小米官方旗舰店",
    description: "徕卡Summilux光学镜头，1英寸大底，骁龙8Gen3旗舰芯片。",
  },
  {
    id: "8",
    title: "良品铺子零食大礼包 休闲零食组合装 1300g 超值装",
    price: 49.9,
    originalPrice: 99,
    image: "https://picsum.photos/seed/snack1/400/400",
    images: [
      "https://picsum.photos/seed/snack1/800/800",
      "https://picsum.photos/seed/snack2/800/800",
    ],
    category: "美食",
    sales: 48900,
    rating: 4.6,
    tags: ["包邮", "30天保价"],
    specs: [
      { name: "规格", options: ["650g", "1300g", "2000g"] },
    ],
    reviews: [
      { id: "r14", user: "吃***货", avatar: "https://picsum.photos/seed/a14/40/40", rating: 5, content: "超值！品种多味道好，追剧必备", date: "2024-01-21", specs: "1300g" },
    ],
    shop: "良品铺子旗舰店",
    description: "12种人气零食组合，满足不同口味需求。独立包装，方便携带。",
    isFlashSale: true,
  },
  {
    id: "9",
    title: "SK-II 神仙水护肤精华液 230ml 日本原装进口",
    price: 1199,
    originalPrice: 1590,
    image: "https://picsum.photos/seed/sk2/400/400",
    images: [
      "https://picsum.photos/seed/sk2/800/800",
      "https://picsum.photos/seed/sk2b/800/800",
    ],
    category: "美妆",
    sales: 9800,
    rating: 4.9,
    tags: ["包邮", "正品保障", "送礼佳品"],
    specs: [
      { name: "规格", options: ["75ml", "160ml", "230ml"] },
    ],
    reviews: [
      { id: "r15", user: "美***肌", avatar: "https://picsum.photos/seed/a15/40/40", rating: 5, content: "用了很多年了，皮肤一直保持很好", date: "2024-01-16", specs: "230ml" },
    ],
    shop: "SK-II官方旗舰店",
    description: "PITERA™精华，调节肌肤代谢，让肌肤晶莹剔透。",
    coupon: "满1000减100",
  },
  {
    id: "10",
    title: "全棉时代纯棉四件套 60支长绒棉床上用品 1.8m床",
    price: 399,
    originalPrice: 899,
    image: "https://picsum.photos/seed/bed1/400/400",
    images: [
      "https://picsum.photos/seed/bed1/800/800",
      "https://picsum.photos/seed/bed2/800/800",
      "https://picsum.photos/seed/bed3/800/800",
    ],
    category: "家居",
    sales: 14200,
    rating: 4.7,
    tags: ["包邮", "30天退换", "运费险"],
    specs: [
      { name: "颜色", options: ["白色", "灰色", "蓝色", "粉色"] },
      { name: "尺寸", options: ["1.5m", "1.8m", "2.0m"] },
    ],
    reviews: [
      { id: "r16", user: "睡***眠", avatar: "https://picsum.photos/seed/a16/40/40", rating: 5, content: "纯棉质感太好了，睡觉特别舒服", date: "2024-01-15", specs: "白色 1.8m" },
      { id: "r17", user: "棉***控", avatar: "https://picsum.photos/seed/a17/40/40", rating: 4, content: "洗了不掉色不缩水，就是有点薄", date: "2024-01-13", specs: "灰色 1.8m" },
    ],
    shop: "全棉时代旗舰店",
    description: "60支长绒棉，A类安全标准。亲肤柔软，吸湿透气，四季通用。",
  },
  {
    id: "11",
    title: "优衣库女款宽松圆领T恤 纯棉短袖上衣 基础款",
    price: 59,
    originalPrice: 99,
    image: "https://picsum.photos/seed/tshirt1/400/400",
    images: [
      "https://picsum.photos/seed/tshirt1/800/800",
      "https://picsum.photos/seed/tshirt2/800/800",
    ],
    category: "服饰",
    sales: 67800,
    rating: 4.5,
    tags: ["包邮", "7天无理由退换"],
    specs: [
      { name: "颜色", options: ["白色", "黑色", "灰色", "藏蓝", "军绿"] },
      { name: "尺码", options: ["XS", "S", "M", "L", "XL"] },
    ],
    reviews: [
      { id: "r18", user: "基***础", avatar: "https://picsum.photos/seed/a18/40/40", rating: 4, content: "基础款百搭，棉质舒适，回购了好几件", date: "2024-01-20", specs: "白色 M" },
    ],
    shop: "优衣库官方旗舰店",
    description: "100%纯棉面料，亲肤透气。宽松版型，简约百搭。",
  },
  {
    id: "12",
    title: "Sony WH-1000XM5 头戴式无线蓝牙降噪耳机",
    price: 2199,
    originalPrice: 2999,
    image: "https://picsum.photos/seed/headphone1/400/400",
    images: [
      "https://picsum.photos/seed/headphone1/800/800",
      "https://picsum.photos/seed/headphone2/800/800",
      "https://picsum.photos/seed/headphone3/800/800",
    ],
    category: "数码",
    sales: 3450,
    rating: 4.9,
    tags: ["包邮", "正品保障", "12期免息"],
    specs: [
      { name: "颜色", options: ["黑色", "银色", "午夜蓝"] },
    ],
    reviews: [
      { id: "r19", user: "音***质", avatar: "https://picsum.photos/seed/a19/40/40", rating: 5, content: "降噪效果太强了，地铁上完全听不到噪音", date: "2024-01-17", specs: "黑色" },
    ],
    shop: "Sony官方旗舰店",
    description: "业界领先降噪技术，30小时续航，轻量化设计仅250g。",
    coupon: "满2000减200",
  },
  {
    id: "13",
    title: "百草味芒果干 100g*3袋 零食果脯 泰国进口大芒果",
    price: 29.9,
    originalPrice: 49.9,
    image: "https://picsum.photos/seed/mango1/400/400",
    images: [
      "https://picsum.photos/seed/mango1/800/800",
      "https://picsum.photos/seed/mango2/800/800",
    ],
    category: "美食",
    sales: 78200,
    rating: 4.5,
    tags: ["包邮"],
    specs: [
      { name: "规格", options: ["100g*1", "100g*3", "100g*5"] },
    ],
    reviews: [
      { id: "r20", user: "果***干", avatar: "https://picsum.photos/seed/a20/40/40", rating: 5, content: "芒果味很浓，甜度刚好，不粘牙！", date: "2024-01-21", specs: "100g*3" },
    ],
    shop: "百草味旗舰店",
    description: "精选泰国金煌芒，自然风干，保留原果风味。",
    isFlashSale: true,
  },
  {
    id: "14",
    title: "雅诗兰黛小棕瓶精华 修护保湿抗初老 50ml",
    price: 680,
    originalPrice: 950,
    image: "https://picsum.photos/seed/esteelauder1/400/400",
    images: [
      "https://picsum.photos/seed/esteelauder1/800/800",
      "https://picsum.photos/seed/esteelauder2/800/800",
    ],
    category: "美妆",
    sales: 15600,
    rating: 4.8,
    tags: ["包邮", "正品保障", "送礼佳品"],
    specs: [
      { name: "规格", options: ["30ml", "50ml", "100ml"] },
    ],
    reviews: [
      { id: "r21", user: "护***肤", avatar: "https://picsum.photos/seed/a21/40/40", rating: 5, content: "熬夜神器，涂了第二天皮肤还是亮的", date: "2024-01-14", specs: "50ml" },
    ],
    shop: "雅诗兰黛官方旗舰店",
    description: "律波肽+透明质酸，修护保湿，改善细纹。",
  },
  {
    id: "15",
    title: "日式简约陶瓷马克杯 办公室水杯 大容量500ml",
    price: 29.9,
    originalPrice: 59,
    image: "https://picsum.photos/seed/mug1/400/400",
    images: [
      "https://picsum.photos/seed/mug1/800/800",
      "https://picsum.photos/seed/mug2/800/800",
    ],
    category: "家居",
    sales: 23400,
    rating: 4.4,
    tags: ["包邮", "7天退换"],
    specs: [
      { name: "颜色", options: ["白色", "米色", "灰色", "绿色"] },
    ],
    reviews: [
      { id: "r22", user: "杯***子", avatar: "https://picsum.photos/seed/a22/40/40", rating: 4, content: "质感很好，容量大，办公室用很合适", date: "2024-01-18", specs: "白色" },
    ],
    shop: "日式生活馆",
    description: "高温烧制陶瓷，安全无铅。简约设计，手感温润。",
    isFlashSale: true,
  },
  {
    id: "16",
    title: "Adidas 阿迪达斯三叶草经典运动外套 男女同款",
    price: 399,
    originalPrice: 699,
    image: "https://picsum.photos/seed/adidas1/400/400",
    images: [
      "https://picsum.photos/seed/adidas1/800/800",
      "https://picsum.photos/seed/adidas2/800/800",
      "https://picsum.photos/seed/adidas3/800/800",
    ],
    category: "服饰",
    sales: 9800,
    rating: 4.7,
    tags: ["包邮", "正品保障", "7天退换"],
    specs: [
      { name: "颜色", options: ["黑色", "藏蓝", "灰色"] },
      { name: "尺码", options: ["S", "M", "L", "XL", "XXL"] },
    ],
    reviews: [
      { id: "r23", user: "运***动", avatar: "https://picsum.photos/seed/a23/40/40", rating: 5, content: "面料很舒服，款式经典好看", date: "2024-01-19", specs: "黑色 L" },
    ],
    shop: "Adidas官方旗舰店",
    description: "经典三叶草系列，运动休闲两不误。优质面料，舒适透气。",
  },
  {
    id: "17",
    title: "iPad Air M2芯片 11英寸 128G WiFi版 学习办公平板",
    price: 4799,
    originalPrice: 5499,
    image: "https://picsum.photos/seed/ipad1/400/400",
    images: [
      "https://picsum.photos/seed/ipad1/800/800",
      "https://picsum.photos/seed/ipad2/800/800",
      "https://picsum.photos/seed/ipad3/800/800",
    ],
    category: "数码",
    sales: 4120,
    rating: 4.9,
    tags: ["包邮", "正品保障", "24期免息"],
    specs: [
      { name: "颜色", options: ["深空灰", "星光色", "紫色", "蓝色"] },
      { name: "存储", options: ["128GB", "256GB", "512GB", "1TB"] },
    ],
    reviews: [
      { id: "r24", user: "果***粉", avatar: "https://picsum.photos/seed/a24/40/40", rating: 5, content: "M2芯片性能强悍，做笔记超流畅", date: "2024-01-20", specs: "深空灰 256GB" },
    ],
    shop: "Apple官方旗舰店",
    description: "M2芯片强劲动力，Liquid Retina显示屏，支持Apple Pencil Pro。",
  },
  {
    id: "18",
    title: "卫龙辣条大礼包 魔芋爽亲嘴烧组合 休闲零食 560g",
    price: 24.9,
    originalPrice: 39.9,
    image: "https://picsum.photos/seed/weilong1/400/400",
    images: [
      "https://picsum.photos/seed/weilong1/800/800",
      "https://picsum.photos/seed/weilong2/800/800",
    ],
    category: "美食",
    sales: 125000,
    rating: 4.6,
    tags: ["包邮"],
    specs: [
      { name: "规格", options: ["280g", "560g", "840g"] },
    ],
    reviews: [
      { id: "r25", user: "辣***条", avatar: "https://picsum.photos/seed/a25/40/40", rating: 5, content: "魔芋爽太上瘾了，根本停不下来！", date: "2024-01-22", specs: "560g" },
    ],
    shop: "卫龙官方旗舰店",
    description: "经典辣条组合，香辣过瘾。独立小包装，解馋神器。",
    isFlashSale: true,
  },
  {
    id: "19",
    title: "MUJI无印良品懒人沙发 单人榻榻米 小户型休闲椅",
    price: 399,
    originalPrice: 750,
    image: "https://picsum.photos/seed/lazy1/400/400",
    images: [
      "https://picsum.photos/seed/lazy1/800/800",
      "https://picsum.photos/seed/lazy2/800/800",
      "https://picsum.photos/seed/lazy3/800/800",
    ],
    category: "家居",
    sales: 7800,
    rating: 4.5,
    tags: ["包邮", "30天退换"],
    specs: [
      { name: "颜色", options: ["灰色", "米色", "深蓝", "墨绿"] },
    ],
    reviews: [
      { id: "r26", user: "懒***人", avatar: "https://picsum.photos/seed/a26/40/40", rating: 5, content: "坐上去就不想起来，太舒服了！", date: "2024-01-16", specs: "灰色" },
    ],
    shop: "MUJI风格家居",
    description: "高密度EPP粒子填充，随身体贴合。棉麻外套可拆洗。",
  },
  {
    id: "20",
    title: "花西子蜜粉定妆粉 持妆防水 油皮亲妈 8g",
    price: 129,
    originalPrice: 199,
    image: "https://picsum.photos/seed/florasis1/400/400",
    images: [
      "https://picsum.photos/seed/florasis1/800/800",
      "https://picsum.photos/seed/florasis2/800/800",
    ],
    category: "美妆",
    sales: 28900,
    rating: 4.7,
    tags: ["包邮", "7天退换"],
    specs: [
      { name: "色号", options: ["透明", "自然色"] },
    ],
    reviews: [
      { id: "r27", user: "化***妆", avatar: "https://picsum.photos/seed/a27/40/40", rating: 5, content: "油皮救星！一整天不脱妆，爱了", date: "2024-01-19", specs: "透明" },
    ],
    shop: "花西子旗舰店",
    description: "微米级粉体，轻盈不卡粉。8小时持妆，控油不拔干。",
    coupon: "满100减15",
  },
  {
    id: "21",
    title: "李宁全掌䨻科技跑鞋 轻弹减震 男女运动鞋",
    price: 369,
    originalPrice: 599,
    image: "https://picsum.photos/seed/lining1/400/400",
    images: [
      "https://picsum.photos/seed/lining1/800/800",
      "https://picsum.photos/seed/lining2/800/800",
    ],
    category: "服饰",
    sales: 15600,
    rating: 4.6,
    tags: ["包邮", "7天退换"],
    specs: [
      { name: "颜色", options: ["白色", "黑色", "灰色"] },
      { name: "尺码", options: ["36", "37", "38", "39", "40", "41", "42", "43", "44"] },
    ],
    reviews: [
      { id: "r28", user: "跑***步", avatar: "https://picsum.photos/seed/a28/40/40", rating: 4, content: "缓震效果不错，适合日常跑步", date: "2024-01-15", specs: "白色 42" },
    ],
    shop: "李宁官方旗舰店",
    description: "全掌䨻科技中底，轻弹缓震。透气网面，舒适包裹。",
  },
  {
    id: "22",
    title: "戴森V15 Detect无线吸尘器 激光探测灰尘 智能除尘",
    price: 4490,
    originalPrice: 5490,
    image: "https://picsum.photos/seed/dyson1/400/400",
    images: [
      "https://picsum.photos/seed/dyson1/800/800",
      "https://picsum.photos/seed/dyson2/800/800",
      "https://picsum.photos/seed/dyson3/800/800",
    ],
    category: "家居",
    sales: 3200,
    rating: 4.8,
    tags: ["包邮", "正品保障", "2年质保"],
    specs: [
      { name: "颜色", options: ["金色", "紫色", "蓝色"] },
    ],
    reviews: [
      { id: "r29", user: "清***洁", avatar: "https://picsum.photos/seed/a29/40/40", rating: 5, content: "激光照出来的灰尘太震撼了，吸力超强", date: "2024-01-12", specs: "金色" },
    ],
    shop: "戴森官方旗舰店",
    description: "激光探测微尘，压电式传感器实时显示。230AW强劲吸力。",
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
}

export function getFlashSaleProducts(): Product[] {
  return products.filter((p) => p.isFlashSale);
}
