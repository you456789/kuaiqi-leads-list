/* 测试数据：28 条线索。真实项目里这里换成接口返回的 JSON，字段名保持一致即可。 */
const LEADS = [
  { company: "成都味香园餐饮管理有限公司", industry: "餐饮", region: "武侯区", contact: "李明", phone: "13800010001", source: "地图检索", score: 86, status: "待跟进", owner: "游建华", updated: "10-17 09:12" },
  { company: "四川乐购优选商贸有限公司", industry: "零售", region: "锦江区", contact: "王芳", phone: "13800010002", source: "行业模板", score: 72, status: "跟进中", owner: "游建华", updated: "10-17 08:45" },
  { company: "成都启航教育咨询有限公司", industry: "教育培训", region: "高新区", contact: "张伟", phone: "13800010003", source: "批量导入", score: 91, status: "跟进中", owner: "游建华", updated: "10-16 17:30" },
  { company: "华西康健医疗科技有限公司", industry: "医疗健康", region: "青羊区", contact: "刘洋", phone: "13800010004", source: "地图检索", score: 64, status: "待跟进", owner: "游建华", updated: "10-16 16:02" },
  { company: "成都宜家美居装饰有限公司", industry: "房产家居", region: "成华区", contact: "陈静", phone: "13800010005", source: "手动录入", score: 78, status: "已转化", owner: "游建华", updated: "10-16 15:20" },
  { company: "天府驰骋汽车服务有限公司", industry: "汽车服务", region: "武侯区", contact: "杨帆", phone: "13800010006", source: "行业模板", score: 55, status: "无效", owner: "游建华", updated: "10-16 14:11" },
  { company: "蓉城丽人美容连锁有限公司", industry: "美容美发", region: "锦江区", contact: "赵雪", phone: "13800010007", source: "地图检索", score: 83, status: "跟进中", owner: "游建华", updated: "10-16 11:56" },
  { company: "蜀风旅行社有限公司", industry: "酒店旅游", region: "青羊区", contact: "黄磊", phone: "13800010008", source: "批量导入", score: 69, status: "待跟进", owner: "游建华", updated: "10-16 10:03" },
  { company: "成都老灶火锅餐饮有限公司", industry: "餐饮", region: "高新区", contact: "周涛", phone: "13800010009", source: "行业模板", score: 88, status: "已转化", owner: "游建华", updated: "10-15 18:40" },
  { company: "绵阳百货大楼集团有限公司", industry: "零售", region: "绵阳", contact: "吴敏", phone: "13800010010", source: "地图检索", score: 74, status: "跟进中", owner: "游建华", updated: "10-15 17:22" },
  { company: "德阳博学职业培训学校", industry: "教育培训", region: "德阳", contact: "郑凯", phone: "13800010011", source: "手动录入", score: 61, status: "待跟进", owner: "游建华", updated: "10-15 16:15" },
  { company: "乐山仁和口腔门诊部", industry: "医疗健康", region: "乐山", contact: "冯倩", phone: "13800010012", source: "行业模板", score: 82, status: "跟进中", owner: "游建华", updated: "10-15 15:08" },
  { company: "成都筑梦家装工程有限公司", industry: "房产家居", region: "武侯区", contact: "褚亮", phone: "13800010013", source: "批量导入", score: 58, status: "无效", owner: "游建华", updated: "10-15 14:00" },
  { company: "成都极速洗车连锁有限公司", industry: "汽车服务", region: "成华区", contact: "卫东", phone: "13800010014", source: "地图检索", score: 77, status: "待跟进", owner: "游建华", updated: "10-15 11:37" },
  { company: "锦江区梵美形象设计中心", industry: "美容美发", region: "锦江区", contact: "蒋雯", phone: "13800010015", source: "手动录入", score: 90, status: "已转化", owner: "游建华", updated: "10-14 17:55" },
  { company: "成都云端酒店管理有限公司", industry: "酒店旅游", region: "高新区", contact: "沈超", phone: "13800010016", source: "行业模板", score: 66, status: "跟进中", owner: "游建华", updated: "10-14 16:44" },
  { company: "成都川菜记忆餐饮有限公司", industry: "餐饮", region: "青羊区", contact: "韩梅", phone: "13800010017", source: "地图检索", score: 85, status: "跟进中", owner: "游建华", updated: "10-14 15:31" },
  { company: "四川惠民连锁超市有限公司", industry: "零售", region: "德阳", contact: "曹阳", phone: "13800010018", source: "批量导入", score: 52, status: "无效", owner: "游建华", updated: "10-14 14:20" },
  { company: "成都新思维外语培训学校", industry: "教育培训", region: "武侯区", contact: "谢琳", phone: "13800010019", source: "行业模板", score: 79, status: "待跟进", owner: "游建华", updated: "10-14 11:12" },
  { company: "成都安康体检中心有限公司", industry: "医疗健康", region: "锦江区", contact: "罗军", phone: "13800010020", source: "地图检索", score: 71, status: "跟进中", owner: "游建华", updated: "10-13 18:05" },
  { company: "绵阳安居房产经纪有限公司", industry: "房产家居", region: "绵阳", contact: "高翔", phone: "13800010021", source: "手动录入", score: 63, status: "待跟进", owner: "游建华", updated: "10-13 17:40" },
  { company: "成都车之道维修服务有限公司", industry: "汽车服务", region: "高新区", contact: "林娜", phone: "13800010022", source: "行业模板", score: 84, status: "已转化", owner: "游建华", updated: "10-13 16:28" },
  { company: "青羊区靓发美容美发店", industry: "美容美发", region: "青羊区", contact: "何勇", phone: "13800010023", source: "地图检索", score: 68, status: "跟进中", owner: "游建华", updated: "10-13 15:15" },
  { company: "乐山大佛文旅发展有限公司", industry: "酒店旅游", region: "乐山", contact: "郭静", phone: "13800010024", source: "批量导入", score: 75, status: "待跟进", owner: "游建华", updated: "10-13 14:02" },
  { company: "成都蜀香楼餐饮管理有限公司", industry: "餐饮", region: "成华区", contact: "马超", phone: "13800010025", source: "行业模板", score: 81, status: "跟进中", owner: "游建华", updated: "10-12 17:50" },
  { company: "德阳万家福商贸有限公司", industry: "零售", region: "德阳", contact: "罗丹", phone: "13800010026", source: "地图检索", score: 59, status: "无效", owner: "游建华", updated: "10-12 16:33" },
  { company: "成都学而优教育科技有限公司", industry: "教育培训", region: "锦江区", contact: "梁波", phone: "13800010027", source: "手动录入", score: 87, status: "已转化", owner: "游建华", updated: "10-12 15:21" },
  { company: "成都瑞康综合门诊部", industry: "医疗健康", region: "武侯区", contact: "宋佳", phone: "13800010028", source: "行业模板", score: 73, status: "待跟进", owner: "游建华", updated: "10-12 14:10" },
];

/* 下拉选项：从数据里自动去重生成，加新数据不用改 HTML */
const INDUSTRIES = [...new Set(LEADS.map((l) => l.industry))];
const REGIONS = [...new Set(LEADS.map((l) => l.region))];
const STATUSES = ["待跟进", "跟进中", "已转化", "无效"];

/* 状态 → 徽标样式类：只在这里映射，样式只在 CSS 里 */
const STATUS_BADGE = {
  "待跟进": "badge-todo",
  "跟进中": "badge-doing",
  "已转化": "badge-done",
  "无效": "badge-dead",
};
