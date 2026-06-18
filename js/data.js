/* ============================================
   学长说 SchoolVoices — data.js
   所有院校数据（50所），严格遵循 schema
   ============================================ */

export const SCHOOLS = [
{
    id: "tsinghua",
    name: "清华大学",
    tags: ["985", "211", "双一流", "北京"],
    info: {
      address: "北京市海淀区清华园1号",
      phone: "010-62785001",
      website: "https://www.tsinghua.edu.cn",
      location: { lng: 116.326, lat: 40.003 }
    },
    ratings: {
      canteen: {
          score: 4.3,
          tags: ["菜系丰富", "偏贵", "清芬园推荐", "紫荆园人气高", "食堂数量多"],
          summary: "清华拥有近20个食堂，涵盖全国各大菜系。清芬园的麻辣香锅、紫荆园的小炒肉都是经典。价格偏贵但品质稳定，是北京高校食堂的标杆。；清华有十五个食堂，菜品丰富，玉树二楼、紫荆、清芬等食堂备受推荐，铁板...",
      },
      dorm: {
        has_AC: true,
        independent_bathroom: false,
        score: 3.5,
        tags: ["无独卫", "有空调", "公共浴室", "研究生有独卫"],
        summary: "本科宿舍大部分为四人间，无独立卫浴用公共浴室；已全部安装空调。研究生宿舍条件更好，部分有独立卫生间。紫荆公寓是主要宿舍区，楼下有洗衣房和便利店。",
        sources: [
          { platform: "知乎", title: "清华大学宿舍条件怎么样？", url: "https://www.zhihu.com/question/example2", date: "2025-07" }
        ]
      },
      teaching: {
          score: 4.3,
          tags: ["卷", "严", "教授强", "学术资源丰富", "自由"],
          summary: "学业压力极大，同学竞争激烈。教授大多水平极高，课程含金量高。GPA 在保研和出国中有很高认可度。图书馆资源全国第一，自习座位常年紧张。；清华教学质量两极分化：部分教授讲课能力极强，但不少教师教学...",
      },
      exam_system: {
        has_make_up: true,
        has_retake: true,
        has_double_pass: true,
        summary: "挂科可补考一次；补考不过必须重修。部分核心课采用平时成绩+期末考试双及格制度，两者均需达到及格线才算通过。",
        sources: [
          { platform: "知乎", title: "清华挂科是一种怎样的体验？", url: "https://www.zhihu.com/question/example4", date: "2025-04" }
        ]
      },
      transportation: {
          subway: ["4号线 圆明园站", "15号线 清华东路西口站"],
          bus: null,
          summary: "地铁13号线五道口站步行可达，15号线清华东路西口站更近。校门口多路公交，共享单车密集覆盖校园周边。；地铁4号线圆明园站步行可达西门，15号线清华东路西口站距离西门较远。校门口多路公交，共享单车...",
      },
      business_district: {
        nearby: ["五道口商圈", "中关村", "中关村创业大街", "清华科技园"],
        summary: "五道口被称为'宇宙中心'，吃喝玩乐一应俱全。中关村商圈步行可达，购物、电影、美食全覆盖。清华科技园内也有不少餐饮和咖啡店。",
        sources: [
          { platform: "小红书", title: "五道口美食地图｜清华北大学子最爱", url: "https://www.xiaohongshu.com/explore/example3", date: "2025-06" }
        ]
      }
    }
  },
{
    id: "pku",
    name: "北京大学",
    tags: ["985", "211", "双一流", "北京"],
    info: {
      address: "北京市海淀区颐和园路5号",
      phone: "010-62751407",
      website: "https://www.pku.edu.cn",
      location: { lng: 116.310, lat: 39.997 }
    },
    ratings: {
      canteen: {
          score: 4.2,
          tags: ["学一食堂", "农园", "价廉物美", "选择多", "北京第一"],
          summary: "北大学一食堂物美价廉，农园食堂品种丰富。整体价格比清华略便宜，口味偏北方。推荐学一的宫保鸡丁和农园的面食窗口。；北大食堂被评价为北京第一、全国前列，物美价廉，家园食堂菜价多数不到10元，味道不错...",
      },
      dorm: {
        has_AC: true,
        independent_bathroom: false,
        score: 3.3,
        tags: ["无独卫", "有空调", "公共浴室", "部分楼栋老旧"],
        summary: "北大本科宿舍多数为四人间，公共浴室。部分老宿舍楼条件较差，但近年陆续翻新。燕园校区宿舍位置优越，上课方便。",
        sources: [
          { platform: "知乎", title: "北京大学宿舍条件怎么样？", url: "https://www.zhihu.com/question/pku1", date: "2025-05" }
        ]
      },
      teaching: {
        score: 4.6,
        tags: ["自由", "学术氛围浓", "通识教育", "大师云集"],
        summary: "北大以自由的学术氛围著称，通识教育体系完善。教授学术水平极高，课堂讨论氛围好。但部分课程考核偏主观，GPA 竞争不如清华激烈。",
        sources: [
          { platform: "知乎", title: "北大和清华的教学风格有何不同？", url: "https://www.zhihu.com/question/pku2", date: "2025-07" }
        ]
      },
      exam_system: {
        has_make_up: true,
        has_retake: true,
        has_double_pass: false,
        summary: "挂科有补考机会，补考不过重修。无平时期末双及格制度，主要看最终总评成绩。",
        sources: []
      },
      transportation: {
        subway: ["4号线 北京大学东门站"],
        bus: ["332", "333", "584", "特4"],
        summary: "地铁4号线北大东门站直达校门，交通便利。校门口公交线路密集，去中关村、五道口都很方便。",
        sources: []
      },
      business_district: {
        nearby: ["中关村", "五道口", "新中关购物中心", "食宝街"],
        summary: "中关村和五道口两大商圈环绕，步行可达。食宝街是两校学生聚餐首选，新中关购物中心满足购物需求。",
        sources: [
          { platform: "小红书", title: "北大周边｜中关村食宝街全攻略", url: "https://www.xiaohongshu.com/explore/pku2", date: "2025-08" }
        ]
      }
    }
  },
{
    id: "fudan",
    name: "复旦大学",
    tags: ["985", "211", "双一流", "上海"],
    info: {
      address: "上海市杨浦区邯郸路220号",
      phone: "021-65642222",
      website: "https://www.fudan.edu.cn",
      location: { lng: 121.502, lat: 31.297 }
    },
    ratings: {
      canteen: {
        score: 4.3,
        tags: ["本帮菜", "旦苑", "南区食堂", "偏甜"],
        summary: "复旦旦苑餐厅是地标，南区食堂选择最多。上海本帮菜偏甜，北方同学需要适应。整体性价比高，周边大学路也有很多选择。",
        sources: [
          { platform: "小红书", title: "复旦食堂｜旦苑必吃清单", url: "https://www.xiaohongshu.com/explore/fudan1", date: "2025-09" }
        ]
      },
      dorm: {
        has_AC: true,
        independent_bathroom: true,
        score: 4.0,
        tags: ["有独卫", "有空调", "条件不错", "邯郸校区最佳"],
        summary: "邯郸校区本科宿舍多数有独立卫生间和空调。南区宿舍条件最好。相比北京高校，复旦宿舍整体条件属于上游水平。",
        sources: [
          { platform: "知乎", title: "复旦大学宿舍条件怎么样？", url: "https://www.zhihu.com/question/fudan1", date: "2025-06" }
        ]
      },
      teaching: {
        score: 4.4,
        tags: ["国际化", "自由", "商科强", "通识教育"],
        summary: "复旦以国际化程度高著称，全英文课程多。商科、新闻、医学实力突出。学风相对自由，学生自主空间大。但部分理工科师资不如交大。",
        sources: [
          { platform: "知乎", title: "在复旦大学就读是一种怎样的体验？", url: "https://www.zhihu.com/question/fudan2", date: "2025-07" }
        ]
      },
      exam_system: {
        has_make_up: true,
        has_retake: true,
        has_double_pass: false,
        summary: "挂科可补考，补考不过重修。无平时期末双及格制度。绩点改革后GPA不再内卷，出国申请友好。",
        sources: []
      },
      transportation: {
        subway: ["10号线 五角场站", "18号线 复旦大学站"],
        bus: ["55", "61", "99", "937"],
        summary: "18号线复旦大学站就在校门口，10号线五角场站步行约10分钟。五角场是杨浦区交通枢纽，出行便利。",
        sources: []
      },
      business_district: {
          nearby: ["五角场", "大学路"],
          summary: "五角场是杨浦核心商圈，合生汇和万达广场近在咫尺。大学路是复旦人的'后花园'，咖啡馆、书店、小餐厅林立，文艺气息浓厚。；复旦大学周边商圈发达，紧邻五角场和大学路，商业配套齐全，生活便利。",
      }
    }
  },
{
    id: "zju",
    name: "浙江大学",
    tags: ["985", "211", "双一流", "浙江"],
    info: {
      address: "浙江省杭州市西湖区余杭塘路866号",
      phone: "0571-87951111",
      website: "https://www.zju.edu.cn",
      location: { lng: 120.126, lat: 30.305 }
    },
    ratings: {
      canteen: {
          score: 4.5,
          tags: ["美食天堂", "紫金港", "多校区", "性价比高", "亚洲最大食堂"],
          summary: "浙大紫金港校区大食堂号称'亚洲最大'，窗口过百个。杭帮菜为主，兼顾全国口味。玉泉校区留学生食堂口碑爆棚。性价比在985中排名前列。；浙大紫金港食堂规模宏大，窗口上百个，菜系丰富，从杭帮菜到西餐应...",
      },
      dorm: {
          score: 4.1,
          tags: ["有独卫", "有空调", "紫金港较新", "部分校区老旧", "四人间"],
          summary: "紫金港校区宿舍条件优秀，独立卫浴+空调标配。但玉泉、西溪等老校区宿舍条件参差不齐，部分需要公共浴室。；紫金港校区宿舍较新，四人间，有空调和独立卫浴，条件好；但玉泉校区宿舍老旧，为公共浴室，条件较差。",
          has_AC: true,
          independent_bathroom: true,
      },
      teaching: {
          score: 3.6,
          tags: ["综合性强", "工科突出", "创新创业", "体量大", "大班灌水"],
          summary: "浙大是学科门类最全的985之一。工科（计算机、控制、机械）强势，农学、医学也不错。体量大导致资源分配不均，热门专业和冷门专业体验差异较大。；浙大计算机专业实力强，但大班教学普遍，学生与教授接触机...",
      },
      exam_system: {
        has_make_up: true,
        has_retake: true,
        has_double_pass: false,
        summary: "挂科可补考，补考不过重修。无平时期末双及格制度。学期短、课程节奏快是最大特点。",
        sources: []
      },
      transportation: {
          subway: null,
          bus: null,
          summary: "5号线紫金港站直达紫金港校区南门。杭州地铁网络日益完善，各校区之间可通过地铁串联。；浙大紫金港校区交通方便，地铁5号线浙大紫金港站位于南门口，校门口多路公交如10路、74路、89路，周边商圈步行...",
      },
      business_district: {
          nearby: ["武林广场", "西湖文化广场"],
          summary: "紫金港校区周边商圈成熟，西溪银泰城步行可达。'堕落街'是浙大学生的深夜食堂，烧烤、奶茶、小吃一条街，夜生活丰富。；浙大紫金港校区周边有西溪银泰城、城西银泰城等商圈，步行可达；紫金港堕落街是著名的...",
      }
    }
  },
{
    id: "nju",
    name: "南京大学",
    tags: ["985", "211", "双一流", "江苏"],
    info: {
      address: "江苏省南京市栖霞区仙林大道163号",
      phone: "025-89683186",
      website: "https://www.nju.edu.cn",
      location: { lng: 118.966, lat: 32.118 }
    },
    ratings: {
      canteen: {
        score: 3.8,
        tags: ["偏咸", "仙林校区", "鼓楼小吃多", "选择一般"],
        summary: "南大仙林校区食堂选择偏少，口味偏江淮菜咸鲜。鼓楼校区周边小吃多，可以弥补食堂的不足。价格尚可，性价比中等。",
        sources: [
          { platform: "小红书", title: "南大食堂真实测评", url: "https://www.xiaohongshu.com/explore/nju1", date: "2025-04" }
        ]
      },
      dorm: {
        has_AC: true,
        independent_bathroom: false,
        score: 3.2,
        tags: ["无独卫", "有空调", "仙林条件一般", "公共浴室"],
        summary: "仙林校区宿舍多数无独立卫浴，使用楼层公共浴室。空调已全部安装。部分新建宿舍楼条件较好。鼓楼校区宿舍条件更老旧。",
        sources: [
          { platform: "知乎", title: "南京大学宿舍条件怎么样？", url: "https://www.zhihu.com/question/nju1", date: "2025-03" }
        ]
      },
      teaching: {
        score: 4.5,
        tags: ["基础学科强", "天文", "地质", "文理见长"],
        summary: "南大以基础学科见长，天文、地质、物理等理科学科全国顶尖。文科底蕴深厚。工科相对偏弱但近年大力发展。小班教学比例高，师生互动好。",
        sources: [
          { platform: "知乎", title: "南京大学的学术实力到底如何？", url: "https://www.zhihu.com/question/nju2", date: "2025-08" }
        ]
      },
      exam_system: {
        has_make_up: true,
        has_retake: true,
        has_double_pass: false,
        summary: "挂科有补考机会，补考不过重修。无平时期末双及格制度。考试难度适中，学风严谨但不极端。",
        sources: []
      },
      transportation: {
          subway: ["1号线 珠江路站", "1号线 鼓楼站", "4号线 鼓楼站", "6号线 苏州校区"],
          bus: null,
          summary: "2号线仙林校区站直达校门，到市中心新街口约40分钟。仙林大学城公交网络完善。；南京大学鼓楼校区附近有地铁1号线珠江路站和鼓楼站、4号线鼓楼站，交通便利；仙林校区有直达新街口的地铁线路，但较拥挤；...",
      },
      business_district: {
          nearby: ["汉口路美食", "紫峰的辛香汇", "新村又来屋", "新白鹿", "海底捞火锅", "新街口"],
          summary: "仙林金鹰和万达茂是主要商圈，购物餐饮齐全。学则路是仙林大学城的美食中心，价格亲民，适合学生消费。；鼓楼校区周边商业繁华，汉口路门附近有众多美食店，如膳当家黄焖鸡米饭、七德好等；新街口商圈步行可达...",
      }
    }
  },
{
    id: "whu",
    name: "武汉大学",
    tags: ["985", "211", "双一流", "湖北"],
    info: {
      address: "湖北省武汉市武昌区八一路299号",
      phone: "027-68754231",
      website: "https://www.whu.edu.cn",
      location: { lng: 114.366, lat: 30.540 }
    },
    ratings: {
      canteen: {
        score: 3.8,
        tags: ["热干面", "工学部食堂", "信息学部食堂"],
        summary: "武大食堂整体不错，工学部食堂口碑最好。武汉特色小吃（热干面、豆皮）在食堂就能吃到。价格适中，但对北方和江浙同学来说口味偏重。",
        sources: [
          { platform: "小红书", title: "武大食堂｜工学部必吃窗口", url: "https://www.xiaohongshu.com/explore/whu1", date: "2025-06" }
        ]
      },
      dorm: {
          score: 3.0,
          tags: ["无独卫", "有空调", "老宿舍多", "湖景宿舍", "部分有独卫"],
          summary: "武大宿舍条件参差不齐，老斋舍历史悠久但设施老旧。多数无独卫，公共浴室。湖滨宿舍可以看东湖是亮点。空调全覆盖。；武汉大学宿舍已实现空调全覆盖，信息学部部分宿舍楼有独立卫生间，但整体宿舍条件因学部而...",
          has_AC: true,
          independent_bathroom: null,
      },
      teaching: {
        score: 4.2,
        tags: ["测绘", "法学", "生物", "校园美"],
        summary: "武大测绘遥感全国第一，法学、生物、新闻实力强。校园环境被誉为'中国最美大学'。学习氛围好但竞争压力适中。",
        sources: []
      },
      exam_system: {
        has_make_up: true,
        has_retake: true,
        has_double_pass: null,
        summary: "挂科可补考，补考不过重修。双及格制度因课程而异，部分核心课实行。",
        sources: []
      },
      transportation: {
          subway: ["2号线 广埠屯站", "2号线 街道口站", "2号线 小洪山站"],
          bus: null,
          summary: "2号线街道口站步行可达，8号线小洪山站更近。校内坡多路陡，共享单车是主要交通工具。；武汉大学周边有多个地铁站，包括2号线广埠屯站、街道口站和小洪山站，出校门步行即可到达。公交信息未明确提及。",
      },
      business_district: {
        nearby: ["街道口商圈", "广埠屯", "楚河汉街", "光谷"],
        summary: "街道口是武大正门商圈，餐饮娱乐齐全。光谷是武昌新兴商业中心，地铁直达。楚河汉街适合周末休闲。",
        sources: [
          { platform: "小红书", title: "武大周边｜街道口美食地图", url: "https://www.xiaohongshu.com/explore/whu2", date: "2025-07" }
        ]
      }
    }
  },
{
    id: "scu",
    name: "四川大学",
    tags: ["985", "211", "双一流", "四川"],
    info: {
      address: "四川省成都市武侯区一环路南一段24号",
      phone: "028-85405222",
      website: "https://www.scu.edu.cn",
      location: { lng: 104.078, lat: 30.633 }
    },
    ratings: {
      canteen: {
        score: 4.4,
        tags: ["川菜天堂", "望江校区", "便宜好吃", "火锅"],
        summary: "川大食堂以川菜为主，辣味十足。望江校区食堂选择多、价格低。在成都读书，校外美食更是加分项，火锅串串遍地都是。",
        sources: [
          { platform: "小红书", title: "川大食堂｜成都好吃的大学食堂", url: "https://www.xiaohongshu.com/explore/scu1", date: "2025-09" }
        ]
      },
      dorm: {
          score: 3.5,
          tags: ["望江老旧", "江安较新", "四人间", "有空调", "独立卫浴"],
          summary: "望江校区宿舍条件偏老旧，江安校区（大一）条件好很多。空调已普及，但独卫不是标配。整体在985中属于中等偏下。；四川大学宿舍条件较好，江安校区为四人间，配备空调和独立卫浴，设施较新；望江校区宿舍较...",
          has_AC: true,
          independent_bathroom: true,
      },
      teaching: {
        score: 4.0,
        tags: ["华西医学", "口腔医学", "综合性强"],
        summary: "川大华西医学中心全国顶尖，口腔医学亚洲第一。工科中等，文科偏弱。综合性大学学科门类全，转专业相对灵活。",
        sources: [
          { platform: "知乎", title: "四川大学的口腔医学有多强？", url: "https://www.zhihu.com/question/scu1", date: "2025-08" }
        ]
      },
      exam_system: {
        has_make_up: null,
        has_retake: null,
        has_double_pass: null,
        summary: null,
        sources: []
      },
      transportation: {
        subway: ["3号线 磨子桥站"],
        bus: null,
        summary: "3号线磨子桥站步行可达望江校区。成都地铁网络发达，出行方便。",
        sources: []
      },
      business_district: {
        nearby: null,
        summary: null,
        sources: []
      }
    }
  },
{
    id: "hit",
    name: "哈尔滨工业大学",
    tags: ["985", "211", "双一流", "黑龙江"],
    info: {
      address: "黑龙江省哈尔滨市南岗区西大直街92号",
      phone: "0451-86412114",
      website: "https://www.hit.edu.cn",
      location: { lng: 126.634, lat: 45.748 }
    },
    ratings: {
      canteen: {
          score: 3.2,
          tags: ["东北菜", "份量大", "偏油偏咸", "冬天有炖菜", "食堂饭菜难吃"],
          summary: "哈工大食堂以东北菜为主，份量大价格低。冬天有热乎的炖菜和饺子。口味偏咸偏油，南方同学需要适应。一校区食堂选择最多。；哈工大食堂饭菜难吃但价格不贵且面向社会开放。二校区食堂定期举办展销会，花样多，...",
      },
      dorm: {
          score: 2.9,
          tags: ["无空调", "无独卫", "公共浴室", "有暖气", "有空调"],
          summary: "哈工大宿舍多数无独卫和空调。但有暖气，冬天室内温暖。一校区部分宿舍楼较旧，二校区条件略好。南方同学需适应大澡堂。；哈工大威海校区宿舍条件多样，1-12公寓2024年改造后均有空调，但多数为公共卫...",
          has_AC: true,
          independent_bathroom: false,
      },
      teaching: {
        score: 4.4,
        tags: ["航天", "机器人", "力学", "工科硬核"],
        summary: "哈工大工科实力极强，航天、机器人、力学、计算机全国顶尖。以'规格严格、功夫到家'著称，学风扎实但课程难度大。",
        sources: []
      },
      exam_system: {
        has_make_up: true,
        has_retake: true,
        has_double_pass: false,
        summary: "挂科有补考，补考不过重修。考试要求严格，工科课程挂科率较高。",
        sources: []
      },
      transportation: {
        subway: ["1号线 哈工大站"],
        bus: ["11", "31", "64", "94"],
        summary: "1号线哈工大站直达校门。哈尔滨冬季严寒，地铁是最佳出行方式。",
        sources: []
      },
      business_district: {
        nearby: ["学府路商圈", "凯德广场", "中央大街"],
        summary: "学府路是哈工大周边主要商圈，凯德广场满足日常购物。中央大街是哈尔滨地标商圈，周末休闲好去处但距离较远。",
        sources: []
      }
    }
  },
{
    id: "xju",
    name: "新疆大学",
    tags: ["211", "双一流", "新疆"],
    info: {
      address: "新疆维吾尔自治区乌鲁木齐市天山区胜利路666号",
      phone: "0991-8582215",
      website: "https://www.xju.edu.cn",
      location: { lng: 87.618, lat: 43.782 }
    },
    ratings: {
      canteen: {
        score: null,
        tags: [],
        summary: null,
        sources: []
      },
      dorm: {
        has_AC: null,
        independent_bathroom: null,
        score: null,
        tags: [],
        summary: null,
        sources: []
      },
      teaching: {
          score: 2.8,
          tags: ["少数民族语言", "中亚研究", "双一流学科", "师资弱", "课程水"],
          summary: "新大是新疆唯一的211/双一流高校。马克思主义理论和化学是双一流学科。师资水平与东部有差距，但国家扶持力度大。；学生评价普遍负面，指出师资整体一般，课程质量低，学风差，行政管理混乱，资源匮乏，就...",
      },
      exam_system: {
        has_make_up: null,
        has_retake: null,
        has_double_pass: null,
        summary: null,
        sources: []
      },
      transportation: {
          subway: null,
          bus: null,
          summary: "评价提到博达校区在山里，交通不便；红湖校区出门有地铁，交通方便；博达新校区周边配套不齐全，交通不太方便。",
      },
      business_district: {
        nearby: null,
        summary: null,
        sources: []
      }
    }
  },
{
    id: "shu",
    name: "上海大学",
    tags: ["211", "上海"],
    info: {
      address: "上海市宝山区上大路99号",
      phone: "021-66134148",
      website: "https://www.shu.edu.cn",
      location: { lng: 121.387, lat: 31.316 }
    },
    ratings: {
      canteen: {
        score: 3.8,
        tags: ["本帮菜", "宝山校区"],
        summary: "上海大学食堂以上海本帮菜为主，口味偏甜。宝山校区食堂选择较多，延长校区偏少。价格在上海高校中属于中等水平。",
        sources: []
      },
      dorm: {
        has_AC: true,
        independent_bathroom: null,
        score: 3.5,
        tags: ["有空调", "宝山较新"],
        summary: "宝山校区宿舍较新，空调覆盖。独卫情况因楼栋而异。三学期制节奏快，对宿舍舒适度要求更高。",
        sources: []
      },
      teaching: {
        score: null,
        tags: [],
        summary: null,
        sources: []
      },
      exam_system: {
        has_make_up: null,
        has_retake: null,
        has_double_pass: null,
        summary: "三学期制意味着每10周一次期末，考试频次高但单次压力小。挂科补考政策因课程而异。",
        sources: []
      },
      transportation: {
          subway: ["7号线 上海大学站", "1号线 延长路站", "1号线 上海马戏城站"],
          bus: null,
          summary: "7号线上海大学站直达宝山校区。到市中心人民广场约40分钟。；上海大学宝山校区靠近7号线上海大学站，延长校区靠近1号线延长路站和上海马戏城站，交通总体方便，但校区大步行距离长。嘉定校区较偏远，实习不便。",
      },
      business_district: {
        nearby: null,
        summary: null,
        sources: []
      }
    }
  },
{
    id: "njupt",
    name: "南京邮电大学",
    tags: ["双一流", "江苏"],
    info: {
      address: "江苏省南京市栖霞区文苑路9号",
      phone: "025-85866888",
      website: "https://www.njupt.edu.cn",
      location: { lng: 118.928, lat: 32.113 }
    },
    ratings: {
      canteen: {
          score: 3.5,
          tags: ["新建三食堂好吃", "环境不错", "价格适中", "仙林食堂不错", "三牌楼食堂不错"],
          summary: "南京邮电大学食堂整体评价较好，新建的三食堂被认为比很多学校食堂好吃，环境也不错。仙林和三牌楼校区食堂均不错，价格适中，一顿饭8-30元不等。锁金村校区食堂装修后环境升级，提供多种美食。",
      },
      dorm: {
          score: null,
          tags: ["有空调", "宿舍条件差异大", "部分翻新", "四人间", "六人间"],
          summary: "南邮宿舍条件因校区和楼栋差异较大，仙林宿舍较好，三牌楼和锁金村较老旧，但已安装空调，部分宿舍正在翻新。",
          has_AC: true,
          independent_bathroom: null,
      },
      teaching: {
          score: 3.4,
          tags: ["通信工程", "电子信息", "双一流学科", "学风好", "管理宽松"],
          summary: "南邮以电子信息为特色，通信工程是双一流学科。就业导向强，毕业生在通信、互联网行业认可度高。；南京邮电大学整体学风不错，管理宽松，计算机相关社团氛围好，就业率在江苏仅次于南大和东南。但宿舍和食堂条...",
      },
      exam_system: {
        has_make_up: null,
        has_retake: null,
        has_double_pass: null,
        summary: null,
        sources: []
      },
      transportation: {
          subway: ["2号线 仙林中心站", "3号线 南京林业大学·新庄站"],
          bus: null,
          summary: "仙林校区距地铁2号线仙林中心站步行约600米，三牌楼校区距3号线南京林业大学·新庄站步行约1.2千米，锁金村校区校门口有公交站和地铁站，交通便利。",
      },
      business_district: {
          nearby: ["新街口商圈"],
          summary: "南京邮电大学锁金村校区地理位置优越，距离亚洲最大商圈新街口商圈很近，周边美食众多，烟火气息浓厚，交通便利，校门口就是公交站和地铁站。",
      }
    }
  },
{
    id: "sustech",
    name: "南方科技大学",
    tags: ["双一流", "广东"],
    info: {
      address: "广东省深圳市南山区学苑大道1088号",
      phone: "0755-88010504",
      website: "https://www.sustech.edu.cn",
      location: { lng: 114.000, lat: 22.598 }
    },
    ratings: {
      canteen: {
        score: 4.0,
        tags: ["新校区", "环境好", "略贵"],
        summary: "南科大校园新、环境好，食堂硬件一流。价格在深圳属于中等偏上。选择不算多但品质不错。",
        sources: []
      },
      dorm: {
          score: 4.5,
          tags: ["有独卫", "有空调", "宿舍好", "书院制", "独立卫浴"],
          summary: "南科大宿舍条件全国顶尖，独立卫浴+空调标配，书院制社区化管理。在深圳这个房价高企的城市，能住这样的宿舍是一种幸福。；南方科技大学宿舍条件优越，本科生为四人间，湖畔宿舍有独立卫浴，二期宿舍为公共卫...",
          has_AC: true,
          independent_bathroom: true,
      },
      teaching: {
          score: 4.5,
          tags: ["教授强", "课程质量高", "科研机会多", "自由", "卷"],
          summary: "南方科技大学师资水平高，课程含金量高，科研资源丰富，学生可自由选课和进实验室。学习氛围浓厚，竞争激烈，但行政和食堂存在不足。整体就读体验优秀，适合有自主学习和科研意愿的学生。",
      },
      exam_system: {
        has_make_up: null,
        has_retake: null,
        has_double_pass: null,
        summary: null,
        sources: []
      },
      transportation: {
          subway: ["5号线 塘朗站"],
          bus: null,
          summary: "校门口宝能城为地铁五号线塘朗站，交通便利，距离深圳北站仅两站，市内通勤选择丰富。",
      },
      business_district: {
        nearby: null,
        summary: null,
        sources: []
      }
    }
  },
{
    id: "henu",
    name: "河南大学",
    tags: ["双一流", "河南"],
    info: {
      address: "河南省开封市顺河回族区明伦街85号",
      phone: "0371-22865194",
      website: "https://www.henu.edu.cn",
      location: { lng: 114.358, lat: 34.797 }
    },
    ratings: {
      canteen: null,
      dorm: {
          score: 2.5,
          tags: ["无独卫", "有空调", "四人间", "公共浴室", "老校区"],
          summary: "河南大学老校区（明伦校区）宿舍条件较差，多为四人间上下铺，无独立卫浴，使用公共浴室，部分宿舍有阳台。已安装空调，但厕所设施老旧，晾衣不便。新校区和郑州校区条件较好。",
          has_AC: true,
          independent_bathroom: false,
      },
      teaching: {
        score: 3.5,
        tags: ["生物学", "双一流学科"],
        summary: "河南大学百年老校，生物学入选双一流。郑州校区正在建设中，未来发展可期。开封生活成本低，适合安心读书。",
        sources: []
      },
      exam_system: null,
      transportation: null,
      business_district: null
    }
  },
{
    id: "szu",
    name: "深圳大学",
    tags: ["广东", "深圳"],
    info: {
      address: "广东省深圳市南山区南海大道3688号",
      phone: "0755-26536235",
      website: "https://www.szu.edu.cn",
      location: { lng: 113.938, lat: 22.534 }
    },
    ratings: {
      canteen: {
        score: 4.0,
        tags: ["粤菜", "选择多", "偏贵"],
        summary: "深大食堂选择丰富，粤菜为主兼顾各地口味。深圳消费水平高，食堂价格比内地大学贵。但校园周边外卖极其发达。",
        sources: []
      },
      dorm: {
          score: 4.2,
          tags: ["有独卫", "有空调", "条件好", "四人间", "上床下桌"],
          summary: "深大宿舍条件好，独立卫浴+空调标配。部分新宿舍是双人间。在深圳能有这样的住宿条件相当不错。；深圳技术大学宿舍为四人间，上床下桌，新装修，配有独立浴室，条件优越，类似度假式酒店。",
          has_AC: null,
          independent_bathroom: true,
      },
      teaching: {
        score: null,
        tags: [],
        summary: null,
        sources: []
      },
      exam_system: {
        has_make_up: null,
        has_retake: null,
        has_double_pass: null,
        summary: null,
        sources: []
      },
      transportation: {
        subway: ["1号线 深大站", "9号线 深大南站"],
        bus: null,
        summary: "1号线深大站、9号线深大南站双地铁覆盖。深圳市内交通便利，实习通勤方便是最大优势。",
        sources: []
      },
      business_district: {
        nearby: ["海岸城", "万象天地", "科技园"],
        summary: "深大位于南山核心区，海岸城和万象天地步行可达。腾讯、百度等大厂近在咫尺，实习机会很多。",
        sources: [
          { platform: "小红书", title: "深大周边｜南山最全商圈指南", url: "https://www.xiaohongshu.com/explore/szu2", date: "2025-10" }
        ]
      }
    }
  },
{
    id: "hznu",
    name: "杭州师范大学",
    tags: ["浙江"],
    info: {
      address: "浙江省杭州市余杭区仓前街道余杭塘路2318号",
      phone: null,
      website: "https://www.hznu.edu.cn",
      location: { lng: 120.027, lat: 30.296 }
    },
    ratings: {
      canteen: {
          score: 3.2,
          tags: ["选择不多", "口味偏江浙咸鲜", "B区勤园食堂推荐", "麻辣香锅好吃", "种类少"],
          summary: "食堂一般，选择不多，口味偏江浙咸鲜，北方同学可能不太习惯。；杭师大食堂整体评价中等偏上，B区勤园食堂被认为最好吃，麻辣香锅等特色菜品受欢迎，但部分校区食堂种类少、价格不便宜，外卖配送费贵且慢。清...",
      },
      dorm: {
          score: 4.0,
          tags: ["四人间", "有空调", "有独卫", "新宿舍楼", "独立卫浴"],
          summary: "仓前校区为新校区，宿舍条件不错，四人间配备空调和独立卫浴，楼下有洗衣房。；宿舍条件为全国平均水平，四人间上床下桌，配备独立卫浴、阳台和空调。部分校区（如下沙）条件稍旧，但仓前校区设施现代化。",
          has_AC: true,
          independent_bathroom: true,
      },
      teaching: {
        score: 3.0,
        tags: ["师范类强", "其他专业一般", "实习机会多"],
        summary: "师范类专业是传统强项，但其他专业比较一般。学校位于杭州城西科创大走廊，实习机会多。",
        sources: [
          { platform: "B站", title: "", url: "https://www.bilibili.com/video/hznu_dorm", date: "2025-08" }
        ]
      },
      exam_system: {
        has_make_up: null,
        has_retake: null,
        has_double_pass: null,
        summary: null,
        sources: []
      },
      transportation: {
          subway: ["5号线 杭师大仓前站"],
          bus: ["286", "148", "467"],
          summary: "地铁尚未通到校门口，最近站点需步行十几分钟。；仓前校区地铁5号线杭师大仓前站直达，南门外有商场和小吃街。公交线路有286、148、467等，班次较多。下沙校区周边宝龙广场步行可达，但仓前校区去主...",
      },
      business_district: {
          nearby: ["宝龙广场", "梦想小镇", "互联网小镇", "青橙里商场", "西溪龙湖天街", "城西银泰", "西溪万象城"],
          summary: "杭师大周边商圈丰富，下沙校区靠近宝龙广场，仓前校区附近有梦想小镇、互联网小镇、青橙里商场，地铁可达西溪龙湖天街、城西银泰、西溪万象城等大型商业体，生活便利。",
      }
    }
  },
{
    id: "ruc",
    name: "中国人民大学",
    tags: ["985", "211", "双一流", "北京"],
    info: {
      address: "北京市海淀区中关村大街59号",
      phone: "010-62511340",
      website: "https://www.ruc.edu.cn",
      location: { lng: 116.313, lat: 39.972 }
    },
    ratings: {
      canteen: null,
      dorm: null,
      teaching: {
          score: 4.5,
          tags: ["教授强", "学术资源丰富", "包容", "自由", "考试公平"],
          summary: "人大作为人文社科顶尖院校，法学、经济学、新闻传播学等学科全国第一，师资力量雄厚，学术氛围自由包容，考试公平严格。校区较小，通州新校区设施尚不完善，但整体教学质量和资源平台不输清北。",
      },
      exam_system: null,
      transportation: {
          subway: ["6号线 潞城站", "22号线 政务中心站"],
          bus: null,
          summary: "人大主校区位于中关村，通州校区紧邻地铁6号线潞城站，可一小时内直达朝阳门；北门附近有在建的22号线政务中心站。通州校区周边商业设施有万象汇，但整体位置偏远，教师通勤不便。",
      },
      business_district: {
          nearby: ["通州万象汇"],
          summary: "人大主校区位于中关村，周边商圈发达，但文本未具体提及名称。通州校区附近有通州万象汇，与东夏园地铁站一体化，购物便利。",
      },
    }
  },
{
    id: "buaa",
    name: "北京航空航天大学",
    tags: ["985", "211", "双一流", "北京"],
    info: {
      address: "北京市海淀区学院路37号",
      phone: "010-82317114",
      website: "https://www.buaa.edu.cn",
      location: { lng: 116.346, lat: 39.982 }
    },
    ratings: {
      canteen: {
          score: 3.5,
          tags: ["沙河食堂量大管饱", "学院路食堂菜品多", "价格合理", "东区食堂选择多", "食堂装修差异大"],
          summary: "北航食堂整体评价中等偏上，沙河校区食堂量大管饱但花样少，学院路校区有三个食堂且菜品丰富，价格在8-16元之间较为合理。东区食堂选择多但装修不如西区，整体能满足基本需求但缺乏特色。",
      },
      dorm: {
          score: null,
          tags: ["四人间", "有空调", "公共浴室", "新宿舍楼", "老楼破旧"],
          summary: "北航有沙河和学院路两个校区。沙河校区宿舍有电梯、新楼，但只有公共浴室；学院路校区宿舍多样，有四人间、上床下桌、空调WiFi覆盖，部分有独立卫浴，部分为公共浴室。整体条件因校区和楼栋而异。",
          has_AC: true,
          independent_bathroom: null,
      },
      teaching: {
          score: 3.0,
          tags: ["卷", "行政僵化", "实习受限", "保研率高", "工科实用主义"],
          summary: "北航教学评价两极分化：正面提及保研率高、教授强、工科实用主义；负面集中于行政僵化、限制实习和自由、人文关怀缺失。整体褒贬参半。",
      },
      exam_system: null,
      transportation: {
          subway: ["昌平线 高教园站"],
          bus: ["昌66"],
          summary: "沙河校区出行不便，地铁昌平线高教园站步行15分钟，有学校摆渡车；学院路校区位于海淀大学城，靠近五道口，交通便利。",
      },
      business_district: {
          nearby: ["五道口"],
          summary: "学院路校区位于海淀区大学城，距离五道口很近，周边商圈繁华，出行方便。沙河校区较偏僻，周边餐饮少，外卖不便。",
      },
    }
  },
{
    id: "bit",
    name: "北京理工大学",
    tags: ["985", "211", "双一流", "北京"],
    info: {
      address: "北京市海淀区中关村南大街5号",
      phone: "010-68914669",
      website: "https://www.bit.edu.cn",
      location: { lng: 116.319, lat: 39.961 }
    },
    ratings: {
      canteen: null,
      dorm: {
          score: 3.5,
          tags: ["四人间", "公共浴室", "有空调", "部分有独卫", "良乡校区条件好"],
          summary: "良乡校区宿舍多为四人间，上铺下桌，有独立阳台，每层有隔开洗澡间供应热水，已安装空调。部分宿舍有独立卫浴，但多数为公共浴室。中关村校区宿舍较旧。整体条件中等偏上，但存在校区差异。",
          has_AC: true,
          independent_bathroom: false,
      },
      teaching: null,
      exam_system: null,
      transportation: {
          subway: null,
          bus: null,
          summary: "文本未提及具体交通信息，仅提到中关村校区交通便利、良乡校区交通不便，但无具体地铁或公交线路。",
      },
      business_district: {
          nearby: ["天街"],
          summary: "良乡校区附近有天街商圈，步行可达，提供吃喝玩乐等消费选择。中关村校区周边商圈档次一般，良乡校区商圈相对偏远。",
      },
    }
  },
{
    id: "cau",
    name: "中国农业大学",
    tags: ["985", "211", "双一流", "北京"],
    info: {
      address: "北京市海淀区清华东路17号",
      phone: "010-62737682",
      website: "https://www.cau.edu.cn",
      location: { lng: 116.354, lat: 40.006 }
    },
    ratings: {
      canteen: {
          score: 4.5,
          tags: ["京中第一食堂", "菜系丰富", "公主楼二楼食堂推荐", "西区食堂回锅肉", "吃腻了"],
          summary: "中国农业大学食堂被誉为'京中第一食堂'，菜品丰富，公主楼二楼食堂和西区食堂备受好评，但长期食用后部分学生感到腻味。",
      },
      dorm: {
          score: 3.5,
          tags: ["有空调", "公共浴室", "六人间", "上床下桌", "部分有独卫"],
          summary: "中国农业大学宿舍条件整体一般，大部分为六人间上床下桌，无独立卫浴，使用公共浴室和楼层公厕。东区部分女生宿舍有独立卫浴。宿舍已安装空调，但教室和图书馆空调不足。西区宿舍为六人间，有小阳台。烟台研究院本科",
          has_AC: true,
          independent_bathroom: false,
      },
      teaching: {
          score: 4.0,
          tags: ["保研率高", "转专业自由", "食堂好", "学习氛围浓", "教授强"],
          summary: "中国农业大学作为985高校，保研率高达37%，转专业成功率70%，食堂被誉为京城第一，学习氛围浓厚，教授水平高，但宿舍条件因校区而异，烟台校区环境一般。",
      },
      exam_system: {
          has_make_up: false,
          has_retake: true,
          has_double_pass: null,
          summary: "挂科没有补考只能重修，两次红色警告退学，管理严格。保研率高，转专业自由，学习氛围浓厚，科研机会多。",
      },
      transportation: null,
      business_district: null,
    }
  },
{
    id: "bnu",
    name: "北京师范大学",
    tags: ["985", "211", "双一流", "北京"],
    info: {
      address: "北京市海淀区新街口外大街19号",
      phone: "010-58806183",
      website: "https://www.bnu.edu.cn",
      location: { lng: 116.367, lat: 39.962 }
    },
    ratings: {
      canteen: {
          score: 4.5,
          tags: ["食堂多", "好吃", "偏贵", "学五抄手推荐", "北京吃饭大学"],
          summary: "食堂种类丰富，味道好，被誉为“北京吃饭大学”，但价格不算便宜。学五的抄手是特色推荐。",
      },
      dorm: {
          score: 2.5,
          tags: ["宿舍拥挤", "有空调", "公共设施升级", "无独卫", "本部位置好"],
          summary: "北师大本部宿舍拥挤，但已安装空调，物业服务较好，公共设施逐步升级。无独立卫浴，使用公共浴室。地理位置优越，位于北二环附近。",
          has_AC: true,
          independent_bathroom: null,
      },
      teaching: {
          score: 4.0,
          tags: ["教授强", "自由", "学术资源丰富", "宿舍拥挤", "课程水"],
          summary: "北师大数科院师资强大，教授年轻有热情，课程扎实；学术资源丰富，地理位置优越，便于交流；学业压力相对较小，自由度高；但宿舍拥挤，部分非专业课质量水。",
      },
      exam_system: null,
      transportation: {
          subway: ["积水潭地铁站", "牡丹园地铁站"],
          bus: ["22"],
          summary: "北师大位于北京三环内，交通便利，附近有积水潭和牡丹园地铁站，公交线路多，如22路可直达西单。学校周边高校密集，生活设施齐全。",
      },
      business_district: {
          nearby: ["天幕新彩云", "中影小西天电影院", "中国电影资料馆（小西天）", "西单", "复兴门", "王府井", "积水潭地铁站", "牡丹园地铁站"],
          summary: "北师大位于北京三环内，交通便利，周边有多个电影院和商圈，如天幕新彩云、中影小西天等，可直达西单、王府井等繁华地段，生活设施齐全。",
      },
    }
  },
{
    id: "nankai",
    name: "南开大学",
    tags: ["985", "211", "双一流", "天津"],
    info: {
      address: "天津市南开区卫津路94号",
      phone: "022-23508132",
      website: "https://www.nankai.edu.cn",
      location: { lng: 117.175, lat: 39.113 }
    },
    ratings: {
      canteen: null,
      dorm: null,
      teaching: null,
      exam_system: null,
      transportation: null,
      business_district: null,
    }
  },
{
    id: "tju",
    name: "天津大学",
    tags: ["985", "211", "双一流", "天津"],
    info: {
      address: "天津市南开区卫津路92号",
      phone: "022-27405948",
      website: "https://www.tju.edu.cn",
      location: { lng: 117.178, lat: 39.114 }
    },
    ratings: {
      canteen: {
          score: 3.5,
          tags: ["菜品种类多", "有爱心餐", "价格实惠", "食堂一般不如清北"],
          summary: "天津大学食堂菜品种类丰富，有爱心餐和免费水果发放，价格实惠，但整体水平一般，不如清北食堂高端。",
      },
      dorm: {
          score: 4.0,
          tags: ["有空调", "四人间", "上床下桌", "公共浴室", "新宿舍楼"],
          summary: "天津大学北洋园校区宿舍为四人间，上床下桌，配有空调和阳台，每层有公共浴室和洗衣房，一楼有通宵自习室等设施，整体条件较好。卫津路校区为六人间。",
          has_AC: true,
          independent_bathroom: false,
      },
      teaching: {
          score: 4.0,
          tags: ["教授强", "学风扎实", "人文关怀", "工科突出", "资源丰富"],
          summary: "天津大学学风严谨扎实，工科实力突出，教授水平高且平易近人。学校人文关怀浓厚，提供丰富的奖学金、助学金和水果工程等福利，食堂和宿舍条件良好。但存在部分课程教学机械、研究生补助低等问题。",
      },
      exam_system: null,
      transportation: null,
      business_district: null,
    }
  },
{
    id: "dlut",
    name: "大连理工大学",
    tags: ["985", "211", "双一流", "辽宁"],
    info: {
      address: "辽宁省大连市甘井子区凌工路2号",
      phone: "0411-84708114",
      website: "https://www.dlut.edu.cn",
      location: { lng: 121.535, lat: 38.882 }
    },
    ratings: {
      canteen: null,
      dorm: {
          score: 3.5,
          tags: ["有空调", "无独卫", "四人间", "公共浴室", "部分有独卫"],
          summary: "大连理工大学宿舍条件因校区和楼栋而异。主校区和开发区部分宿舍已安装空调，但本科宿舍多为四人间无独卫，使用公共浴室；盘锦校区有独立卫浴但依赖太阳能，且曾无空调。研究生宿舍条件更好。整体评分中等偏上。",
          has_AC: true,
          independent_bathroom: false,
      },
      teaching: null,
      exam_system: {
          has_make_up: true,
          has_retake: true,
          has_double_pass: null,
          summary: "挂科后有补考机会，补考通过不算挂科；补考未过需重修，重修需额外付费。未提及平时期末双及格制度。",
      },
      transportation: {
          subway: null,
          bus: null,
          summary: "大连理工大学主校区位于市内，交通相对便利，但开发区校区和盘锦校区交通不便，出行依赖公交或打车，公交班次少，出租车司机素质差。",
      },
      business_district: null,
    }
  },
{
    id: "neu",
    name: "东北大学",
    tags: ["985", "211", "双一流", "辽宁"],
    info: {
      address: "辽宁省沈阳市和平区文化路三巷11号",
      phone: "024-83687318",
      website: "https://www.neu.edu.cn",
      location: { lng: 123.419, lat: 41.77 }
    },
    ratings: {
      canteen: null,
      dorm: {
          score: 2.5,
          tags: ["无独卫", "有空调", "公共浴室", "四人间", "浑南校区"],
          summary: "东北大学浑南校区宿舍为四人间，上床下桌，无独立卫浴，使用公共浴室；已安装空调。宿舍条件一般，部分宿舍有独卫但无热水。食堂和地理位置存在不便。",
          has_AC: true,
          independent_bathroom: false,
      },
      teaching: null,
      exam_system: null,
      transportation: null,
      business_district: {
          nearby: ["中街"],
          summary: "学生日常提到去中街吃烤猪蹄、蛋挞、糖水等，但未详细描述商圈整体情况。浑南校区周边商圈较远，最近的白塔或全运路万达约5公里，交通不便。南湖校区位于市中心，吃喝玩乐方便。",
      },
    }
  },
{
    id: "jlu",
    name: "吉林大学",
    tags: ["985", "211", "双一流", "吉林"],
    info: {
      address: "吉林省长春市朝阳区前进大街2699号",
      phone: "0431-85166502",
      website: "https://www.jlu.edu.cn",
      location: { lng: 125.286, lat: 43.829 }
    },
    ratings: {
      canteen: null,
      dorm: {
          score: 2.5,
          tags: ["无空调", "公共浴室", "四人间", "限电500w", "公共卫生间"],
          summary: "吉大宿舍条件整体较差，中心校区本科生无空调、无独卫、限电500w、11:30断电，公共浴室开放时间受限。部分宿舍有独卫，但多数为公共设施。南湖校区四人间上床下桌，无空调，公共卫生间和浴室。",
          has_AC: false,
          independent_bathroom: false,
      },
      teaching: null,
      exam_system: null,
      transportation: null,
      business_district: null,
    }
  },
{
    id: "sjtu",
    name: "上海交通大学",
    tags: ["985", "211", "双一流", "上海"],
    info: {
      address: "上海市闵行区东川路800号",
      phone: "021-54740000",
      website: "https://www.sjtu.edu.cn",
      location: { lng: 121.437, lat: 31.025 }
    },
    ratings: {
      canteen: null,
      dorm: null,
      teaching: null,
      exam_system: null,
      transportation: {
          subway: ["5号线 东川路站"],
          bus: null,
          summary: "上海交通大学闵行校区面积巨大，校园内提供免费环线班车和共享单车，校门口有5号线东川路地铁站，但离市中心较远。",
      },
      business_district: null,
    }
  },
{
    id: "tongji",
    name: "同济大学",
    tags: ["985", "211", "双一流", "上海"],
    info: {
      address: "上海市杨浦区四平路1239号",
      phone: "021-65982200",
      website: "https://www.tongji.edu.cn",
      location: { lng: 121.503, lat: 31.285 }
    },
    ratings: {
      canteen: null,
      dorm: {
          score: null,
          tags: ["有空调", "嘉定宿舍好", "四平路宿舍一般", "沪西破旧", "沪北内部不错"],
          summary: "同济大学宿舍条件因校区而异：嘉定校区条件较好，允许装空调；四平路校区住宿一般；沪西校区破旧；沪北校区虽小但内部设施不错。整体未明确提及独立卫浴情况。",
          has_AC: true,
          independent_bathroom: null,
      },
      teaching: null,
      exam_system: null,
      transportation: null,
      business_district: null,
    }
  },
{
    id: "ecnu",
    name: "华东师范大学",
    tags: ["985", "211", "双一流", "上海"],
    info: {
      address: "上海市普陀区中山北路3663号",
      phone: "021-62233333",
      website: "https://www.ecnu.edu.cn",
      location: { lng: 121.408, lat: 31.232 }
    },
    ratings: {
      canteen: null,
      dorm: {
          score: 4.5,
          tags: ["两人间", "独立卫浴", "有空调", "上床下桌", "24小时不断电"],
          summary: "闵行校区研究生宿舍为两人间，上床下桌，带独立卫浴和电热水器，空调需租赁，24小时不断电不断网，宿舍楼内有公共洗衣机和热水机，周边生活配套齐全，性价比高。",
          has_AC: true,
          independent_bathroom: true,
      },
      teaching: null,
      exam_system: null,
      transportation: null,
      business_district: null,
    }
  },
{
    id: "seu",
    name: "东南大学",
    tags: ["985", "211", "双一流", "江苏"],
    info: {
      address: "江苏省南京市江宁区东南大学路2号",
      phone: "025-52090222",
      website: "https://www.seu.edu.cn",
      location: { lng: 118.821, lat: 31.891 }
    },
    ratings: {
      canteen: null,
      dorm: null,
      teaching: {
          score: 2.5,
          tags: ["课程水", "师资弱", "应试教育", "管理严", "实践差"],
          summary: "东南大学教学质量存在矛盾，课程质量低、照本宣科、缺乏实践，且推行高中式管理限制学生自由。计算机等专业学习氛围不佳，学生实践能力差，但刷绩点氛围较好。",
      },
      exam_system: null,
      transportation: {
          subway: ["3号线 九龙湖站", "3号线 东大九龙湖校区站"],
          bus: null,
          summary: "东南大学九龙湖校区靠近地铁3号线，出行较便利；四牌楼校区位于市区，靠近新街口、鸡鸣寺，交通方便；无锡校区偏郊区，周围冷清。整体交通条件因校区而异，九龙湖校区近年地铁开通后改善明显。",
      },
      business_district: {
          nearby: ["百家湖"],
          summary: "东南大学周边商圈因校区而异：四牌楼校区靠近新街口、鸡鸣寺，吃喝玩乐便利；九龙湖校区位置偏，最近商场需去百家湖；无锡校区冷清，周边类似郊区。",
      },
    }
  },
{
    id: "ustc",
    name: "中国科学技术大学",
    tags: ["985", "211", "双一流", "安徽"],
    info: {
      address: "安徽省合肥市包河区金寨路96号",
      phone: "0551-63602184",
      website: "https://www.ustc.edu.cn",
      location: { lng: 117.267, lat: 31.837 }
    },
    ratings: {
      canteen: null,
      dorm: {
          score: 3.5,
          tags: ["有空调", "公共浴室", "四人间", "宿舍条件差异大", "有暖气"],
          summary: "中科大宿舍条件因校区和年级差异较大：中校区和高新校区条件较好，有空调、电梯、阳台，但无独立卫浴；东校区宿舍老旧，部分无阳台、有蟑螂、漏水问题。所有宿舍均为上床下桌，晚11:30熄灯不断空调，有暖气。",
          has_AC: true,
          independent_bathroom: false,
      },
      teaching: {
          score: 4.0,
          tags: ["卷", "教授强", "数理基础扎实", "转专业自由", "保研率高"],
          summary: "科大以高强度的数理基础课和竞争激烈的学业环境著称，教授水平高，课程含金量高。转专业政策灵活，保研率较高，但生活条件参差不齐，部分宿舍老旧。",
      },
      exam_system: null,
      transportation: null,
      business_district: null,
    }
  },
{
    id: "xmu",
    name: "厦门大学",
    tags: ["985", "211", "双一流", "福建"],
    info: {
      address: "福建省厦门市思明区思明南路422号",
      phone: "0592-2186110",
      website: "https://www.xmu.edu.cn",
      location: { lng: 118.095, lat: 24.441 }
    },
    ratings: {
      canteen: null,
      dorm: null,
      teaching: null,
      exam_system: null,
      transportation: null,
      business_district: {
          nearby: ["沙美美食街"],
          summary: "厦门大学翔安校区周边有沙美美食街，校内商业配套包括肯德基、古茗、瑞幸等餐饮店和电影院，但食堂口味一般，校外夜市热闹。思明校区周边景点多，交通便利。",
      },
    }
  },
{
    id: "sdu",
    name: "山东大学",
    tags: ["985", "211", "双一流", "山东"],
    info: {
      address: "山东省济南市历城区山大南路27号",
      phone: "0531-88362852",
      website: "https://www.sdu.edu.cn",
      location: { lng: 117.053, lat: 36.674 }
    },
    ratings: {
      canteen: null,
      dorm: null,
      teaching: {
          score: 4.0,
          tags: ["学风淳朴", "教授强", "学术资源丰富", "卷", "保研质量高"],
          summary: "山东大学学风淳朴踏实，学生努力程度高，学术资源丰富，保研清北人数全国第一，保研质量高。师资力量雄厚，教学资源一流，但部分校区设施陈旧，存在官僚主义问题。",
      },
      exam_system: null,
      transportation: {
          subway: ["8号线 山东大学站"],
          bus: ["22"],
          summary: "山东大学龙山校区附近有地铁8号线山东大学站，可换乘章丘22路公交。市区老校区如洪家楼校区交通便利，公交地铁网络发达。兴隆山校区较偏，三面环山一面立交桥，距离市中心远。",
      },
      business_district: null,
    }
  },
{
    id: "ouc",
    name: "中国海洋大学",
    tags: ["985", "211", "双一流", "山东"],
    info: {
      address: "山东省青岛市崂山区松岭路238号",
      phone: "0532-66782478",
      website: "https://www.ouc.edu.cn",
      location: { lng: 120.496, lat: 36.161 }
    },
    ratings: {
      canteen: null,
      dorm: {
          score: null,
          tags: ["有空调", "部分有独卫", "崂山校区", "西海岸校区"],
          summary: "宿舍条件因校区而异：崂山校区有空调但无独立卫浴，西海岸校区有独立卫浴和空调。整体评价未给出综合评分。",
          has_AC: true,
          independent_bathroom: null,
      },
      teaching: null,
      exam_system: null,
      transportation: null,
      business_district: null,
    }
  },
{
    id: "hust",
    name: "华中科技大学",
    tags: ["985", "211", "双一流", "湖北"],
    info: {
      address: "湖北省武汉市洪山区珞喻路1037号",
      phone: "027-87541114",
      website: "https://www.hust.edu.cn",
      location: { lng: 114.416, lat: 30.514 }
    },
    ratings: {
      canteen: {
          score: 4.5,
          tags: ["食堂数量多", "新品频出", "东一食堂推荐", "喻园食堂水饺排队", "东三食堂热干面便宜"],
          summary: "华科食堂数量多、质量高，经常推出新品，东一食堂、喻园食堂水饺和东三食堂热干面备受好评，价格实惠，生活体验极佳。",
      },
      dorm: null,
      teaching: {
          score: 3.0,
          tags: ["卷", "课程水", "师资弱", "形式主义", "教授强"],
          summary: "华科教学评价两极分化：部分教授水平高、课程含金量足，但大量课程存在PPT阅读器、形式主义严重、实验报告繁琐等问题。学风严谨但竞争激烈，学生普遍感到压力大。",
      },
      exam_system: null,
      transportation: null,
      business_district: {
          nearby: ["光谷"],
          summary: "华科周边商圈以光谷为核心，是武汉最繁华的商圈之一，提供丰富的购物、餐饮和娱乐选择。校园内生活便利，食堂众多，出门即可到达光谷，生活幸福感较高。",
      },
    }
  },
{
    id: "csu",
    name: "中南大学",
    tags: ["985", "211", "双一流", "湖南"],
    info: {
      address: "湖南省长沙市岳麓区麓山南路932号",
      phone: "0731-88876114",
      website: "https://www.csu.edu.cn",
      location: { lng: 112.937, lat: 28.162 }
    },
    ratings: {
      canteen: null,
      dorm: null,
      teaching: null,
      exam_system: null,
      transportation: null,
      business_district: null,
    }
  },
{
    id: "hnu",
    name: "湖南大学",
    tags: ["985", "211", "双一流", "湖南"],
    info: {
      address: "湖南省长沙市岳麓区麓山南路2号",
      phone: "0731-88822881",
      website: "https://www.hnu.edu.cn",
      location: { lng: 112.947, lat: 28.181 }
    },
    ratings: {
      canteen: {
          score: 2.0,
          tags: ["食堂不好吃", "窗口少选择不多", "古朴怀旧设计", "食堂难吃"],
          summary: "湖南大学食堂整体评价较差，多个来源提到食堂不好吃、窗口少选择不多，设计古朴怀旧。学生更倾向于去校外小吃街和麓山南路觅食。",
      },
      dorm: {
          score: 4.0,
          tags: ["有空调", "有独卫", "四人间", "上床下桌", "新宿舍楼"],
          summary: "湖南大学宿舍条件较好，天马、德智等园区多为四人间，上床下桌，配备空调和独立卫浴。部分宿舍有阳台，园区内设施齐全。但存在老旧宿舍（如190*70cm木板床），且食堂质量参差不齐。",
          has_AC: true,
          independent_bathroom: true,
      },
      teaching: {
          score: 3.5,
          tags: ["教授强", "内卷", "科研氛围好", "食堂难吃", "校园网差"],
          summary: "湖南大学教学实力在985中算好，教授水平高且对学生负责，科研氛围浓厚，但存在内卷严重、食堂难吃、校园网差等问题。",
      },
      exam_system: null,
      transportation: {
          subway: ["地铁都在学校里"],
          bus: null,
          summary: "湖南大学位于长沙市区，交通极为便利。地铁直达校园内部，宿舍园区门口有两个地铁站，可直达市内各大商场和景点；公交线路遍布周边。开放式校园设计使得出行非常方便。",
      },
      business_district: {
          nearby: ["五一步行街", "洋湖商圈", "后湖"],
          summary: "湖南大学位于长沙市区，周边商圈丰富，五一步行街和洋湖商圈是主要娱乐选择，后湖适合散步露营。学校无围墙，出宿舍即美食街，麓山南路和小吃街美食众多，交通便利，地铁直达各大商场和景点。",
      },
    }
  },
{
    id: "sysu",
    name: "中山大学",
    tags: ["985", "211", "双一流", "广东"],
    info: {
      address: "广东省广州市海珠区新港西路135号",
      phone: "020-84112828",
      website: "https://www.sysu.edu.cn",
      location: { lng: 113.296, lat: 23.1 }
    },
    ratings: {
      canteen: null,
      dorm: null,
      teaching: {
          score: 2.0,
          tags: ["课程水", "师资弱", "教务差", "大班灌水", "放养"],
          summary: "学生反映课程质量两极分化，部分教师讲课无趣、内容陈旧，教务管理混乱，已读不回、信息错误频发。学校放养式管理，但学业压力大，课程安排不合理，期末复习困难。",
      },
      exam_system: null,
      transportation: null,
      business_district: null,
    }
  },
{
    id: "scut",
    name: "华南理工大学",
    tags: ["985", "211", "双一流", "广东"],
    info: {
      address: "广东省广州市天河区五山路381号",
      phone: "020-87110000",
      website: "https://www.scut.edu.cn",
      location: { lng: 113.348, lat: 23.151 }
    },
    ratings: {
      canteen: null,
      dorm: {
          score: 4.5,
          tags: ["有空调", "独立卫浴", "四人间", "新宿舍楼", "部分校区老旧"],
          summary: "大学城校区E栋为新宿舍，四人间带独立卫浴和空调，条件优越；C栋条件较差。五山校区宿舍老旧，部分为民国建筑，设施陈旧。国际校区设施一流。整体评价因校区差异大。",
          has_AC: true,
          independent_bathroom: true,
      },
      teaching: null,
      exam_system: null,
      transportation: null,
      business_district: null,
    }
  },
{
    id: "cqu",
    name: "重庆大学",
    tags: ["985", "211", "双一流", "重庆"],
    info: {
      address: "重庆市沙坪坝区沙正街174号",
      phone: "023-65102371",
      website: "https://www.cqu.edu.cn",
      location: { lng: 106.457, lat: 29.57 }
    },
    ratings: {
      canteen: null,
      dorm: null,
      teaching: {
          score: 3.5,
          tags: ["工科突出", "教授强", "学风好", "硬件设施好", "管理差"],
          summary: "重庆大学作为工科院校，传统工科实力强劲，教授教学水平高，学风良好，硬件设施完善。但信息学科发展不足，管理水平较差，存在查课等不合理制度。",
      },
      exam_system: null,
      transportation: null,
      business_district: null,
    }
  },
{
    id: "uestc",
    name: "电子科技大学",
    tags: ["985", "211", "双一流", "四川"],
    info: {
      address: "四川省成都市高新西区西源大道2006号",
      phone: "028-61831137",
      website: "https://www.uestc.edu.cn",
      location: { lng: 103.932, lat: 30.752 }
    },
    ratings: {
      canteen: null,
      dorm: {
          score: 3.5,
          tags: ["有空调", "无独卫", "公共浴室", "二人间", "上床下桌"],
          summary: "清水河校区研究生宿舍为二人间，上床下桌，有空调和独立卫生间，但无阳台和独卫；沙河校区条件较差，无独卫和阳台，有公共浴室；深研院宿舍条件最好，有独卫和空调。整体评分中等偏上。",
          has_AC: true,
          independent_bathroom: false,
      },
      teaching: null,
      exam_system: null,
      transportation: {
          subway: null,
          bus: null,
          summary: "文本中未提及具体交通信息，仅在第6条提到交通不便、无地铁，但无具体线路或公交号。",
      },
      business_district: null,
    }
  },
{
    id: "xjtu",
    name: "西安交通大学",
    tags: ["985", "211", "双一流", "陕西"],
    info: {
      address: "陕西省西安市碑林区咸宁西路28号",
      phone: "029-82668307",
      website: "https://www.xjtu.edu.cn",
      location: { lng: 108.988, lat: 34.249 }
    },
    ratings: {
      canteen: {
          score: 4.5,
          tags: ["康桥苑砂锅方便面推荐", "物美价廉", "梧桐食堂麻辣锅菠菜面", "梧桐二楼自选菜性价比高", "食堂偏油腻辛辣"],
          summary: "西安交大食堂整体评价较高，康桥苑的砂锅方便面物美价廉，梧桐食堂的麻辣锅菠菜面、自选菜等深受好评，但部分南方学生反映菜品偏油腻辛辣。",
      },
      dorm: {
          score: 3.0,
          tags: ["四人间", "独卫", "公共澡堂", "部分有阳台", "无电梯"],
          summary: "本科宿舍多为四人间，有独立卫生间，但使用公共澡堂，部分有阳台。文治宿舍无电梯，楼道有异味；崇实书院有新建澡堂。研究生宿舍条件较好，创新港宿舍为单人间且设施齐全。",
          has_AC: null,
          independent_bathroom: false,
      },
      teaching: null,
      exam_system: null,
      transportation: null,
      business_district: null,
    }
  },
{
    id: "nwpu",
    name: "西北工业大学",
    tags: ["985", "211", "双一流", "陕西"],
    info: {
      address: "陕西省西安市碑林区友谊西路127号",
      phone: "029-88493941",
      website: "https://www.nwpu.edu.cn",
      location: { lng: 108.912, lat: 34.244 }
    },
    ratings: {
      canteen: {
          score: 2.0,
          tags: ["云天苑餐厅难吃", "海天苑餐厅好吃但远", "食堂价格便宜", "超市偏贵"],
          summary: "西工大食堂整体评价两极分化：云天苑餐厅被多次吐槽难吃且不干净，海天苑餐厅好吃但距离远。一食堂价格便宜管饱，但超市商品价格偏高。",
      },
      dorm: {
          score: 2.5,
          tags: ["四人间", "无独卫", "有空调", "老校区条件差", "新校区环境好"],
          summary: "西工大宿舍条件差异较大：长安校区（新校区）为四人间上床下桌，有空调，但部分无独卫；友谊校区（老校区）条件较差，四人间拥挤，部分无独卫和阳台。整体评价中等偏下，老校区尤其差。",
          has_AC: true,
          independent_bathroom: false,
      },
      teaching: null,
      exam_system: null,
      transportation: {
          subway: null,
          bus: ["333", "346", "332", "728", "734", "751", "774", "高新城乡2号线", "高新城乡7号线", "高新城乡10号线"],
          summary: "长安校区交通极差，偏远且公交线路中看不中用，仅333、728、734等少数线路可用，车速慢、站站停，到市区需90分钟以上。友谊校区交通便利，南门西门多路公交，附近有地铁5、6号线换乘站。校车是去市区最",
      },
      business_district: null,
    }
  },
{
    id: "lzu",
    name: "兰州大学",
    tags: ["985", "211", "双一流", "甘肃"],
    info: {
      address: "甘肃省兰州市城关区天水南路222号",
      phone: "0931-8912129",
      website: "https://www.lzu.edu.cn",
      location: { lng: 103.858, lat: 36.048 }
    },
    ratings: {
      canteen: {
          score: 3.5,
          tags: ["食堂饭菜难以下咽", "4元牛肉面物美价廉", "食堂好吃", "水果贵"],
          summary: "兰州大学食堂评价两极分化：部分学生认为食堂饭菜难以下咽，一周后嘴里泛苦；但也有学生称赞食堂好吃，尤其提到4元一碗的牛肉面物美价廉。水果价格偏贵是普遍吐槽点。",
      },
      dorm: {
          score: 3.0,
          tags: ["无空调", "公共浴室", "四人间", "有暖气", "新宿舍楼"],
          summary: "榆中校区宿舍为四人间，空间较大，有阳台，但无独立卫浴，使用公共浴室；夏天无空调，冬天有暖气；部分新宿舍楼条件较好，但整体设施一般。",
          has_AC: false,
          independent_bathroom: false,
      },
      teaching: {
          score: 3.5,
          tags: ["学风好", "师资强", "位置偏远", "基础设施改善中", "性价比高"],
          summary: "兰州大学学风扎实严谨，师资力量雄厚，教学质量高，但地理位置偏远，基础设施在改善中。学生评价褒贬不一，正面强调学术氛围和性价比，负面指出环境偏僻和就业困难。",
      },
      exam_system: null,
      transportation: {
          subway: null,
          bus: null,
          summary: "文本未提及具体交通信息，仅提到榆中校区位置偏远、校车通勤约一小时，以及门外有K902路公交接驳地铁，但未给出具体线路号。",
      },
      business_district: null,
    }
  },
{
    id: "bjtu",
    name: "北京交通大学",
    tags: ["211", "双一流", "北京"],
    info: {
      address: "北京市海淀区上园村3号",
      phone: "010-51688521",
      website: "https://www.bjtu.edu.cn",
      location: { lng: 116.343, lat: 39.951 }
    },
    ratings: {
      canteen: {
          score: 4.5,
          tags: ["食堂数量多", "明湖餐厅推荐", "益民小炒好吃", "价格实惠", "东区麻辣烫推荐"],
          summary: "北京交通大学食堂数量众多，口味丰富，价格实惠。明湖餐厅、益民小炒、东区麻辣烫等窗口备受好评，整体饮食体验极佳。",
      },
      dorm: {
          score: 2.0,
          tags: ["六人间", "上下铺", "水泥地", "公共水房", "公共厕所"],
          summary: "宿舍条件较差，为六人间上下铺，水泥地，一层楼共用公共水房和厕所，无独立卫浴，空调情况未提及。",
          has_AC: null,
          independent_bathroom: false,
      },
      teaching: null,
      exam_system: null,
      transportation: null,
      business_district: {
          nearby: ["凯德贸"],
          summary: "北京交通大学位于海淀区南部，毗邻西直门，去凯德贸游玩购物十分方便，周边吃吃喝喝的地方很多，交通便利。",
      },
    }
  },
{
    id: "bupt",
    name: "北京邮电大学",
    tags: ["211", "双一流", "北京"],
    info: {
      address: "北京市海淀区西土城路10号",
      phone: "010-62282045",
      website: "https://www.bupt.edu.cn",
      location: { lng: 116.359, lat: 39.965 }
    },
    ratings: {
      canteen: null,
      dorm: {
          score: 2.5,
          tags: ["无独卫", "公共浴室", "有空调", "八人间", "臭虫问题"],
          summary: "北邮宿舍条件整体较差，西土城校区多为6-8人间上下铺，无独立卫浴，需去公共澡堂，部分宿舍有臭虫问题；沙河校区条件较好，为4人间上床下桌，有独立卫生间和楼层浴室。已安装空调。",
          has_AC: true,
          independent_bathroom: false,
      },
      teaching: {
          score: 2.0,
          tags: ["师资弱", "课程水", "大班灌水", "管理严苛", "基础设施差"],
          summary: "北邮教学质量差，师资弱，课程水，管理严苛且不近人情，基础设施差，宿舍条件恶劣，但就业氛围浓厚，校友资源丰富，适合自学和就业导向的学生。",
      },
      exam_system: {
          has_make_up: null,
          has_retake: true,
          has_double_pass: null,
          summary: "北邮考试制度严格，挂科可重修，但存在为抓人而抓人的现象，部分课程设置不合理，教学质量参差不齐，整体学风严谨但缺乏人文关怀。",
      },
      transportation: {
          subway: ["蓟门桥地铁站"],
          bus: null,
          summary: "北邮西土城校区位于北京北三环市中心，交通便利，附近有蓟门桥地铁站，步行可达。沙河校区位于昌平区，有免费校车连接两校区。",
      },
      business_district: null,
    }
  },
{
    id: "shufe",
    name: "上海财经大学",
    tags: ["211", "双一流", "上海"],
    info: {
      address: "上海市杨浦区国定路777号",
      phone: "021-65903505",
      website: "https://www.shufe.edu.cn",
      location: { lng: 121.498, lat: 31.304 }
    },
    ratings: {
      canteen: {
          score: 3.5,
          tags: ["装修好", "种类少", "价格贵", "味道一般", "绿叶食堂推荐"],
          summary: "上财食堂装修有格调，但种类少、价格贵、味道一般，与复旦、同济相比有差距。部分食堂如绿叶食堂有较多选择，价格正常。",
      },
      dorm: null,
      teaching: null,
      exam_system: null,
      transportation: {
          subway: ["3号线", "10号线", "18号线"],
          bus: null,
          summary: "上海财经大学位于上海市杨浦区五角场，交通便利。校内设有地铁口，可乘坐3号线、10号线和18号线（即将开通），学校门口有公交站，去陆家嘴、南京路等核心区域方便。实习通勤至陆家嘴、尚浦中心等地便捷，周边共",
      },
      business_district: {
          nearby: ["大学路", "五角场"],
          summary: "上财位于上海杨浦区五角场街道，周边有大学路美食街和五角场超大商圈，步行15分钟可达，吃喝玩乐齐全，实习通勤方便。",
      },
    }
  },
{
    id: "cupl",
    name: "中国政法大学",
    tags: ["211", "双一流", "北京"],
    info: {
      address: "北京市昌平区府学路27号",
      phone: "010-58909068",
      website: "https://www.cupl.edu.cn",
      location: { lng: 116.252, lat: 40.222 }
    },
    ratings: {
      canteen: null,
      dorm: {
          score: 2.5,
          tags: ["无独立卫浴", "有空调", "六人间", "校园小", "公共澡堂"],
          summary: "中国政法大学宿舍条件较为俭朴，多为六人间，无独立卫浴和上床下桌，使用公共澡堂；宿舍配备空调和暖气，空调夜间不断电。校园面积小，但生活设施齐全。",
          has_AC: true,
          independent_bathroom: false,
      },
      teaching: null,
      exam_system: null,
      transportation: {
          subway: ["昌平线"],
          bus: null,
          summary: "中国政法大学位于昌平区，校园面积小，步行即可穿行。昌平校区靠近昌平线地铁站，但进城或去北京南站需两小时以上。附近有悦荟等商场，但其他商业区较萧条。",
      },
      business_district: {
          nearby: ["悦荟"],
          summary: "中国政法大学位于昌平区城区，周边有商业街、区政府和公园，美食饭店众多，但商场除悦荟外较为萧条。",
      },
    }
  },
{
    id: "xdu",
    name: "西安电子科技大学",
    tags: ["211", "双一流", "陕西"],
    info: {
      address: "陕西省西安市长安区西沣路兴隆段266号",
      phone: "029-88202212",
      website: "https://www.xidian.edu.cn",
      location: { lng: 108.836, lat: 34.122 }
    },
    ratings: {
      canteen: {
          score: 3.5,
          tags: ["竹园餐厅装潢好", "丁香餐厅风评欠佳", "物美价廉", "食堂口味正宗", "海棠食堂"],
          summary: "西电食堂整体评价较好，竹园餐厅装潢与口味俱佳，海棠和竹园物美价廉，但丁香餐厅风评较差。食堂可吃到正宗陕西美食，价格实惠，月生活费1000元可维持。",
      },
      dorm: {
          score: 4.5,
          tags: ["有空调", "独立卫浴", "上床下桌", "四人间", "新宿舍楼"],
          summary: "西电南校区本科生宿舍为四人间，上床下桌，配备独立卫浴和空调暖气，环境舒适。研究生宿舍条件更好，如杭研院为二人间独立卫浴。部分老宿舍楼条件稍差，但整体住宿条件优秀。",
          has_AC: true,
          independent_bathroom: true,
      },
      teaching: {
          score: 4.0,
          tags: ["卷", "学风好", "教授强", "竞赛氛围浓厚", "工科突出"],
          summary: "西电学风扎实，学生普遍勤奋，竞赛氛围浓厚，教授水平高，尤其在电子信息领域实力强劲。校园设施完善，宿舍条件好，但考勤严格，课程压力大，适合想认真学东西的学生。",
      },
      exam_system: null,
      transportation: {
          subway: ["6号线 西电科大·未来之瞳站"],
          bus: null,
          summary: "西电长安校区附近有地铁6号线西电科大·未来之瞳站，校门口即可乘坐，前往市区约1小时。公交线路未明确提及，但校内综合楼可满足日常需求，校外交通整体便利。",
      },
      business_district: null,
    }
  },
{
    id: "swjtu",
    name: "西南交通大学",
    tags: ["211", "双一流", "四川"],
    info: {
      address: "四川省成都市郫都区犀安路999号",
      phone: "028-66366010",
      website: "https://www.swjtu.edu.cn",
      location: { lng: 103.991, lat: 30.769 }
    },
    ratings: {
      canteen: null,
      dorm: null,
      teaching: {
          score: 3.0,
          tags: ["教授强", "课程水", "卷", "师资弱", "培养方案不合理"],
          summary: "西南交大教学资源丰富，部分教授如崔老师、马老师认真负责，但计算机系培养方案不合理，课程设计过多，实验课与理论课脱节，部分课程内容浅显，学生压力大。",
      },
      exam_system: null,
      transportation: null,
      business_district: null,
    }
  },
{
    id: "heu",
    name: "哈尔滨工程大学",
    tags: ["211", "双一流", "黑龙江"],
    info: {
      address: "黑龙江省哈尔滨市南岗区南通大街145号",
      phone: "0451-82519740",
      website: "https://www.hrbeu.edu.cn",
      location: { lng: 126.681, lat: 45.775 }
    },
    ratings: {
      canteen: {
          score: 4.0,
          tags: ["天美二楼粤式烧腊推荐", "小美一楼麻辣拌", "大美二楼拌面汤面", "天美黄焖鸡小面金氏韩餐", "食堂不错"],
          summary: "哈工程食堂整体评价不错，多个食堂各有特色，如天美二楼的粤式烧腊、小美一楼的麻辣拌、大美二楼的拌面汤面等，品种丰富，受到学生好评。",
      },
      dorm: {
          score: 2.5,
          tags: ["无空调", "公共浴室", "四人寝", "上床下桌", "部分有独卫"],
          summary: "哈工程宿舍条件一般，本科新生有四人寝上床下桌和独立卫生间，但无独立浴室，需去公共澡堂；无空调，夏天难熬。研究生宿舍为四人寝上床下桌。整体条件中等偏下。",
          has_AC: false,
          independent_bathroom: false,
      },
      teaching: {
          score: 4.0,
          tags: ["教授强", "学风好", "教学质量高", "就业好", "科研强"],
          summary: "哈工程教学质量高，学风好，教授水平高，科研资源丰富，就业在军工和研究所领域有优势，但行政官僚气息较重，住宿条件一般。",
      },
      exam_system: null,
      transportation: {
          subway: ["3号线"],
          bus: null,
          summary: "学校门口就是地铁站，地铁3号线开通后出行便利，十几分钟可达中央大街。",
      },
      business_district: null,
    }
  }
];
