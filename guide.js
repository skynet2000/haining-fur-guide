const sources = {
  local: ['浙江在线 · 11 月海宁皮革城实地走访', 'https://zjnews.zjol.com.cn/yc/qmt/202611/t20261118_32034622.shtml'],
  retail: ['DT 财经 · 11 月各类皮草零售价位', 'https://cj.sina.com.cn/articles/view/1750070171/684ff39b01901ivb6'],
  fox: ['深水财经社 · 1 月狐狸毛外套举例', 'https://caifuhao.eastmoney.com/news/20260112181120450978230'],
  rabbit: ['什么值得买 · 海宁獭兔短款报价个例', 'https://post.smzdm.com/p/axk6w439/'],
  summer: ['什么值得买 · 海宁 8 月反季样本', 'https://post.smzdm.com/p/ak8xoq24/'],
  sheep: ['什么值得买 · 羊皮毛一体及兔毛预算', 'https://post.smzdm.com/p/ak8lwqd8/'],
  sable: ['界面新闻 · 12 月紫貂价格报道', 'https://www.jiemian.com/article/15396727.html'],
  care: ['中国质量新闻网 · 毛皮标识、选购与养护', 'https://m.cqn.com.cn/cg/content/2021-06/22/content_8704905.htm'],
  types: ['中国质量新闻网 · 水貂、狐狸、獭兔的特点', 'https://m.cqn.com.cn/xfzn/content/2011-12/15/content_1433446.htm'],
  label: ['新华网 · 皮毛一体怎么认', 'https://www3.xinhuanet.com/fashion/20260317/61bcb2e29b9947f4ba73d187d7afc2aa/c.html'],
  grade: ['凤凰网 · 紫标与皇冠等拍卖等级', 'https://news.ifeng.com/c/8qjYcx5yus2'],
  trim: ['皮革科学与工程 · 毛条编织与拼接工艺', 'https://www.scupgkg.cn/cn/article/pdf/preview/10.19677/j.issn.1004-7964.2022.06.016.pdf#page=5'],
  case: ['海宁市消保委 · 水貂工艺争议与消费提醒', 'https://www.zj315.org/News/ArticleDetail.aspx?iIY2ISQvqOAnE8GPIpP0EA=%3D'],
  brand: ['界面新闻 · 付智恩的紫貂、水貂价格', 'https://www.jiemian.com/article/15376568.html'],
  color: ['中国皮革网 · 紫貂底色与银针', 'https://oa.chinaleather.org/front/article/144536/'],
  cut: ['皮革科学与工程 · 拼接、抽刀和间革', 'https://www.scupgkg.cn/cn/article/pdf/preview/10.19677/j.issn.1004-7964.2022.06.016.pdf#page=3'],
  news: ['三湘都市报 · 长沙门店价格举例', 'https://m.voc.com.cn/xhn/news/202603/31672105.html'],
  vest: ['什么值得买 · 海宁兔毛马甲个例', 'https://post.smzdm.com/p/az8zw5m5/']
}

const listings = {
  sableHood: ['虎窝淘 · 整皮紫貂连帽款', 'https://tao.hooos.com/goods_Z9zozZxU6tPDzr5DYvSBB0fVt6-d8ZBBDFnyoXWODafW.html'],
  sableMid: ['虎窝淘 · 整皮紫貂中长款', 'https://tao.hooos.com/goods_6repBewu8tG5NKmpPztwwzIot3-XNReeAC09bbJKrDFW.html'],
  sableLong: ['虎窝淘 · 整皮紫貂长款', 'https://tao.hooos.com/goods_JAOyOgVSRtqrzAmrY0hXNkFvta-A7AqqefDZJmvK0JsD.html'],
  sableTrim: ['虎窝淘 · 紫貂领配水貂衣身', 'https://tao.hooos.com/goods_NaVnZo7T5tG6v9eMJXCx7xHRtB-vz2ooBs8oj7Wv3pug.html'],
  sableShort: ['虎窝淘 · 标称横排紫貂短款', 'https://tao.hooos.com/goods_O4OdZaOuzt6nK2apgMINNZTMtJ-aAZjjVSj98597ojt7.html'],
  minkCut: ['虎窝淘 · 整貂全抽刀长款', 'https://tao.hooos.com/goods_OV5Dod6Uzt6nNAKoPOcNq4CMtJ-gQXnn3spNkyXA3WSn.html'],
  minkLabel: ['虎窝淘 · 紫标水貂全抽刀长款', 'https://tao.hooos.com/goods_GJe9RVYS8tYkZBM9A8cYvDCQtJ-NeRBBocn7b9gM6WHg.html'],
  minkHood: ['虎窝淘 · 整貂连帽长款', 'https://tao.hooos.com/goods_oeJJNVkhrtK9dowjqKhD9OTntN-3RZ770FX6807Weat7.html'],
  foxVest: ['虎窝淘 · 狐狸毛车条短马甲', 'https://tao.hooos.com/goods_qMjb6bAc2t4OQdJ925igRdUWt0-NeRBBoczbJ5vdnRHyz.html'],
  foxStrip: ['淘优券 · 狐狸毛车条短外套', 'https://www.taouq.com/id-adb8gDzCotMJ0zOGn5hQzacjty-oMZ778Fe0zmAOBYS4/'],
  foxLong: ['虎窝淘 · 狐狸毛车条中长款', 'https://tao.hooos.com/goods_9mk8yyVCBtOD2RvZKDh22afQt6-gQXnn3sAnvn5Og9Soq.html'],
  foxWhole: ['虎窝淘 · 标称整皮狐狸腹毛短款', 'https://tao.hooos.com/goods_Zr4A90xnC6tP8GBqk3JsBw8fVt6-DokRR8IPArAGwXrtA.html'],
  foxCoat: ['淘优券 · 整皮狐狸款', 'https://www.taouq.com/id-DOZPDrAtDt5QrnPV8xuQqxUjtn-p3j775c2eVXe6x8fA/'],
  rexWeave: ['虎窝淘 · 獭兔双面编织短款', 'https://tao.hooos.com/goods_YJkezX0MiptX4KoROVnSWW4f2t6-DokRR8IPOZO25VKCy.html'],
  rexVest: ['淘优券 · 整皮獭兔横排夹革马甲', 'https://www.taouq.com/id-zMW4KVRSetaV3WRDpguvvrtdt4-VeR99wcQ7M9Yx85CzO/'],
  rexWhole: ['虎窝淘 · 獭兔整皮短款', 'https://tao.hooos.com/goods_gPAqg5jwt3t2ONjGP0mioojfatr-3RZ770FXK6QBZgbFn.html'],
  rexRow: ['虎窝淘 · 獭兔整皮横排短款', 'https://tao.hooos.com/goods_eQjBo0nvtDtdJ4POZa4h88xTzt0-RWRNNzuX32oON4JhX.html'],
  rexLong: ['虎窝淘 · 獭兔整皮长款', 'https://tao.hooos.com/goods_8BojnOntnt9y9OAn8mfggNSbt8-3RZ770FXvOKq2jnuqB.html'],
  woolShort: ['虎窝淘 · 托斯卡纳卷毛短款', 'https://tao.hooos.com/goods_kr3QWxYuYtaY7brPPPuGGNFPtJ-XNReeAC33v7v3xAU6.html'],
  woolStand: ['虎窝淘 · 托斯卡纳立领短款', 'https://tao.hooos.com/goods_x2ne0RziktqaGb9zzzCQQdHAt9-XNReeAC3PXBpDgdI9.html']
}

// 价格按条记录。区间来自同一来源，单品标价分别列示。
const guide = [
  {
    name: '紫貂', aliases: '俄罗斯紫貂 紫貂皮 俄紫 银针 满天星 貂皮', swatch: 7,
    summary: '先认衣身，分清紫貂领和紫标水貂',
    prices: [
      ['付智恩 · 多款', [30000, 80000], 'brand'],
      ['整皮连帽款', 46400, 'sableHood', '整皮'],
      ['整皮中长款', 69160, 'sableMid', '整皮'],
      ['整皮长款', 185800, 'sableLong', '整皮'],
      ['横排短款', 196500, 'sableShort', '排皮']
    ],
    context: '3 万到 8 万是一个品牌多款产品的售价。其余是不同商品的网上标价，包含高价个例。短款也可能比别家的长款贵，不能按衣长推算差价。海宁当季整皮和拼紫貂的分档成交价还缺少可靠样本。',
    tip: '听到「俄貂」，先看衣身标的是紫貂还是水貂，再问用整张皮还是碎料、原色还是染色。「满天星」常指浅色银针的分布，问清评级依据，别凭灯下闪光判断。',
    ask: '可以把衣身、袖子和领子各自的毛种写下来吗？哪些地方用了拼料？原色还是染过的？'
  },
  {
    name: '水貂', aliases: '水貂大衣 水貂毛皮 貂皮 貂绒', swatch: 1,
    summary: '整貂、拼貂和抽刀款分开比',
    prices: [
      ['普通水貂大衣', 10000, 'local', '', '以上'],
      ['拼貂短款', [1300, 2200], 'summer', '拼皮'],
      ['整貂全抽刀长款', 12348, 'minkCut', '整皮 抽刀'],
      ['紫标水貂全抽刀长款', 13879, 'minkLabel', '抽刀'],
      ['水貂全抽刀配紫貂领', 15800, 'sableTrim', '抽刀 毛领'],
      ['整貂连帽长款', 30292, 'minkHood', '整皮'],
      ['付智恩 · 多款', [5000, 30000], 'brand'],
      ['拼貂中长款', [1800, 2800], 'summer', '拼皮'],
      ['国产母貂整皮 60–70 cm', [4400, 5600], 'summer', '整皮 短款'],
      ['进口整皮 60–70 cm', [5800, 7000], 'summer', '整皮 短款'],
      ['国产母貂整皮 80–95 cm', [6000, 7500], 'summer', '整皮 中长款'],
      ['进口整皮 80–95 cm', [7500, 9500], 'summer', '整皮 中长款'],
      ['进口整皮过膝款', [9500, 14000], 'summer', '整皮 长款 紫标 皇冠']
    ],
    context: '11 月海宁普通水貂大衣普遍过万元，报道未细分用料。按衣长拆开的整貂与拼貂价格来自 8 月反季分享，可能有库存款。进口短款和中长款为商家所称的短二天鹅绒，过膝款标称紫标或皇冠。',
    tip: '整貂也会有接缝。抽刀是裁缝方法，整张皮可以抽刀。拼貂可用真水貂小料，要问是整件拼，还是袖底、腋下局部拼。比较时量后中衣长，确认是否含领。',
    ask: '衣身和袖子都用整皮吗？腋下、侧腰、袖底有没有补小块？请把部位和衣长写在单据上。'
  },
  {
    name: '狐狸毛', aliases: '狐毛 银狐 蓝狐 狐狸皮草 狐狸毛皮', swatch: 0,
    summary: '同是狐狸毛，先看用在哪、怎么缝',
    prices: [
      ['狐狸腹毛外套', 2000, 'fox', '', '多'],
      ['车条短外套', 824, 'foxStrip', '车条'],
      ['整皮款', 4339, 'foxCoat', '整皮'],
      ['车条短马甲', 798, 'foxVest', '车条'],
      ['车条中长款', 1555, 'foxLong', '车条'],
      ['标称整皮腹毛短款', 1057, 'foxWhole', '整皮']
    ],
    context: '腹毛、背毛说的是取料部位。「整皮腹毛」这种叫法要继续问，整张裁制和腹部皮条缝制用料不同。各单品标价只代表这一款，不能拿马甲去压长袖外套的价。',
    tip: '侧身照镜子看肩部是否显宽。请店主拨开两排毛，看看皮条之间是皮、布还是网，间隔多宽。车条也可能用真狐狸毛。',
    ask: '说的整皮是整张直接做衣身，还是整张切成条再车到布上？袖子也一样吗？'
  },
  {
    name: '獭兔毛', aliases: '獭兔皮 獭兔毛皮 兔毛 力克斯兔 雷克斯兔', swatch: 3,
    summary: '编织、横排夹革、整皮都能见到',
    prices: [
      ['短外套 · 做法未注明', [2000, 3000], 'rabbit'],
      ['双面编织短款', 818, 'rexWeave', '编织'],
      ['整皮短外套', 1780, 'rexWhole', '整皮'],
      ['整皮横排夹革马甲', 998, 'rexVest', '整皮 排皮 夹革'],
      ['整皮横排短款', 2689, 'rexRow', '整皮 排皮'],
      ['整皮长款', 2800, 'rexLong', '整皮']
    ],
    context: '海宁一家档口的短外套开价两三千，报道没有注明工艺。网店样本把编织、夹革和整皮款拆开看。写了「整皮」的衣服也可能在两排皮之间夹革条。',
    tip: '獭兔绒毛密、表面平。普通兔毛剪短后也可能相似。先问具体兔种，再看肘部和袖口的毛是否整齐、接缝有没有露底。',
    ask: '这是獭兔还是别的兔皮？两排毛之间夹了什么、宽多少？能写到单子上吗？'
  },
  {
    name: '小湖羊', aliases: '湖羊 小湖羊皮衣 羊羔皮 羊毛皮', swatch: 4,
    summary: '轻软细卷，先确认是否为湖羊羔皮',
    prices: [['小湖羊皮衣', 6000, 'local', '皮毛一体', '多']],
    context: '11 月 18 日浙江在线走访海宁的一件小湖羊皮衣，款式和衣长未细分。普通羊毛皮衣的低价不能直接套用。',
    tip: '「小羊皮」和「羔羊毛」都不足以确认品种。请看主体标识，确认皮和毛天然相连。',
    ask: '您说的小湖羊是湖羊羔皮吗？衣身和袖子都用这种皮吗？有对应凭证吗？'
  },
  {
    name: '羊皮毛一体', aliases: '羊羔毛 羊剪绒 绵羊皮 羊毛皮 羊羔皮 皮毛一体', swatch: 2,
    summary: '比较厚度、重量和袖子活动量',
    prices: [
      ['普通羊皮款预算', [2000, 5000], 'sheep', '皮毛一体'],
      ['托斯卡纳卷毛短款', 2399, 'woolShort', '皮毛一体 托卡'],
      ['托斯卡纳立领短款', 2648, 'woolStand', '皮毛一体 托卡'],
      ['绵羊皮款 · 长沙门店', [3000, 4000], 'news', '皮毛一体']
    ],
    context: '前一档来自消费者分享，另列两个网售短款及外地门店的价格作对照。托斯卡纳是这里的商品名称，产地和用料还要核实。小湖羊另列。',
    tip: '毛和皮天然连在一起。看衣身标识，问能否看看下摆边缘。扣好试穿几分钟，抬手看看袖子硬不硬、肩膀累不累。',
    ask: '衣身是带皮板的羊毛皮，还是羊毛织在布上？能给我看看下摆边缘吗？'
  },
  {
    name: '普通兔毛', aliases: '草兔毛 家兔 兔皮 兔毛皮', swatch: 6,
    summary: '马甲与长袖分开，留意袖口掉毛',
    prices: [['草兔款', 1000, 'sheep', '', '左右'], ['兔毛马甲 · 兔种未明', 220, 'vest']],
    context: '两例来自不同消费者分享。马甲的兔种、工艺不明确，不能当成整皮獭兔外套的价格。',
    tip: '轻抚看是否成撮掉毛，重点看袖口、肩头和肘部。',
    ask: '具体用哪种兔毛皮？衣身是整皮、局部拼还是碎拼？'
  },
  {
    name: '貉子毛', aliases: '貉毛 貉子毛皮 貉子皮 貉皮', swatch: 5,
    summary: '长针毛明显，先问衣身还是毛领',
    prices: [['狐、貉品牌合并价位', [2500, 8000], 'retail']],
    context: '这是行业报道里狐狸、貉子等品牌成衣的合并价位，缺少海宁单独的貉子毛成交样本。仅毛领用貉子的款式不能参照这一档。',
    tip: '扣上最上面的扣子，再转头感受脖子和下巴是否舒服。衣身、内胆和领口分开问。',
    ask: '貉子毛具体用在哪儿？让我看看衣身和毛领各自的成分好吗？'
  },
  {
    name: '人造皮草', aliases: '仿皮草 仿毛 环保毛 环保皮草 聚酯纤维 腈纶', swatch: 8,
    summary: '按面料和绒面成分判断，别只看里料',
    prices: [['品质较好的仿毛 · 长沙', [700,1000], 'news', '人造毛']],
    context: '3 月长沙一家店对较好款的报价。普通仿毛也有几百元的款，款式和品牌会影响售价。',
    tip: '人造绒面常见聚酯纤维或腈纶。里料写聚酯纤维很常见，不能据此判断外层。试试袖底是否容易打结。',
    ask: '绒面是什么纤维？洗护标怎么写的？平时能在家洗吗？'
  }
]

const methods = {
  整皮: ['多张整皮，也会有接缝', '用完整皮张的主要部位裁成衣片，再拼成一件衣服。可以整张排，也能切条抽刀。只说原料是整皮，还要确认成衣结构。', '前后身、两只袖子都用整皮吗？侧腰和腋下补小块了吗？'],
  局部拼: ['比如身整袖拼、腋下补料', '大身用整皮，袖子或局部用小块皮拼。店家说「半整皮」时，请他指出拼料的具体位置。没有统一的折价比例。', '能指出哪些位置用了小料吗？请和全身同料的款分开报价。'],
  拼皮: ['块拼、碎拼、拼貂', '多块小料拼成衣片。拼貂也可能是真水貂，块的大小、取料部位和接缝平整度都会影响价格。', '是大块拼还是碎料拼？衣袖和后背的接缝能看一下吗？'],
  毛领: ['只在局部用了贵的毛', '领子、门襟、袖口和内胆可以与衣身完全不同。比如紫貂领配水貂身，先按水貂衣服比较，再问毛领差价。', '去掉或换掉这条领子，衣身是什么毛、多少钱？'],
  排皮: ['直排、横排和斜排', '说的是皮张或皮条排列的方向。直排沿衣长，横排横过衣身，斜排有倾角。横条纹也可能来自车条或夹革，不能光看纹路认整皮。', '横排之间是毛皮直接相接，还是隔着皮革、布或针织料？'],
  抽刀: ['整皮也能做全抽刀', '将皮张按规律切成细条再错位缝合，改变长度和垂感。整皮、全抽刀可同时成立。细密缝线本身不能说明用了碎料。', '哪些部位做了抽刀？衣身、袖底有没有另外补拼小块？'],
  夹革: ['也叫间革、隔条', '在毛皮之间夹入其他皮革条。两排毛会遮住中间的间隙，外面看着密，实际毛皮覆盖范围可能不同。', '能把毛拨开看看吗？每排毛皮多宽，中间的革条多宽？'],
  车条: ['把毛皮条缝到底料上', '毛皮裁条后按间距车缝在底料上。即使用整张皮切条，成衣也要按条宽、条距和底布来比。', '底下是布、针织还是皮？背后、袖子和前面排得一样密吗？'],
  编织: ['把细条穿进网眼或编进织物', '通常偏轻软，弯曲处更容易看到网底。看编织密度、两面覆盖和收边，马甲与长袖款分开问。', '单面还是双面编织？能看看袖口和下摆的网底吗？'],
  皮毛一体: ['毛天然长在同一张皮上', '描述皮和毛的关系。整件衣服仍可能由多块羊毛皮拼成。成分只写「羊毛」时，还要确认有没有天然皮板。', '能给我看下摆原有开口和主体标识吗？有复合布底吗？'],
  人造毛: ['织物仿毛，按纤维成分挑', '看主体和绒面的成分。聚酯纤维、腈纶等可做出接近天然毛皮的外观。里料一栏只说明内衬。', '绒面和底布各是什么成分？能给我看洗护标吗？']
}
