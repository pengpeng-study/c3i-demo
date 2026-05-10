// Auto-generated 100 test events for 教育安全事件处置平台
export interface EducationEvent {
  id: string;
  date: string;
  province: string;
  city: string;
  district: string;
  coordinates: [number, number];
  severity: "一般" | "严重" | "特别严重" | "领导批示";
  category: "师德师风" | "师生聚集" | "网络安全" | "意识形态" | "群死群伤" | "校园安全";
  stage: "待办" | "正在办" | "已办";
}

export const events: EducationEvent[] = [
  { id: "AQ-2024-001", date: "2024-02-19", province: "辽宁省", city: "沈阳市", district: "和平区", coordinates: [123.42, 41.79], severity: "严重", category: "师德师风", stage: "正在办" },
  { id: "AQ-2024-003", date: "2024-09-03", province: "天津市", city: "天津市", district: "河东区", coordinates: [117.23, 39.12], severity: "一般", category: "网络安全", stage: "已办" },
  { id: "AQ-2024-004", date: "2024-06-15", province: "广西壮族自治区", city: "柳州市", district: "鱼峰区", coordinates: [109.45, 24.28], severity: "一般", category: "意识形态", stage: "待办" },
  { id: "AQ-2024-005", date: "2024-02-06", province: "北京市", city: "北京市", district: "朝阳区", coordinates: [116.46, 39.92], severity: "一般", category: "群死群伤", stage: "正在办" },
  { id: "AQ-2024-006", date: "2024-04-10", province: "山东省", city: "济宁市", district: "兖州区", coordinates: [116.78, 35.55], severity: "一般", category: "校园安全", stage: "正在办" },
  { id: "AQ-2024-010", date: "2024-04-07", province: "陕西省", city: "咸阳市", district: "渭城区", coordinates: [108.73, 34.36], severity: "一般", category: "意识形态", stage: "正在办" },
  { id: "AQ-2024-011", date: "2024-05-20", province: "湖南省", city: "湘潭市", district: "岳塘区", coordinates: [112.96, 27.82], severity: "一般", category: "群死群伤", stage: "待办" },
  { id: "AQ-2024-017", date: "2024-06-15", province: "湖北省", city: "襄阳市", district: "樊城区", coordinates: [112.14, 32.04], severity: "一般", category: "群死群伤", stage: "已办" },
  { id: "AQ-2024-018", date: "2024-09-22", province: "辽宁省", city: "沈阳市", district: "沈河区", coordinates: [123.46, 41.8], severity: "一般", category: "校园安全", stage: "正在办" },
  { id: "AQ-2024-025", date: "2024-04-14", province: "安徽省", city: "合肥市", district: "庐阳区", coordinates: [117.27, 31.88], severity: "一般", category: "师德师风", stage: "待办" },
  { id: "AQ-2024-030", date: "2024-08-06", province: "湖南省", city: "长沙市", district: "芙蓉区", coordinates: [113.04, 28.18], severity: "一般", category: "校园安全", stage: "正在办" },
  { id: "AQ-2024-031", date: "2024-12-26", province: "湖南省", city: "长沙市", district: "岳麓区", coordinates: [112.93, 28.23], severity: "一般", category: "师德师风", stage: "正在办" },
  { id: "AQ-2024-033", date: "2024-06-15", province: "河南省", city: "洛阳市", district: "涧西区", coordinates: [112.41, 34.66], severity: "一般", category: "网络安全", stage: "待办" },
  { id: "AQ-2024-035", date: "2024-12-22", province: "江西省", city: "南昌市", district: "东湖区", coordinates: [115.9, 28.69], severity: "一般", category: "群死群伤", stage: "正在办" },
  { id: "AQ-2024-036", date: "2024-04-10", province: "广西壮族自治区", city: "南宁市", district: "兴宁区", coordinates: [108.38, 22.87], severity: "一般", category: "校园安全", stage: "待办" },
  { id: "AQ-2024-037", date: "2024-06-11", province: "浙江省", city: "嘉兴市", district: "秀洲区", coordinates: [120.71, 30.76], severity: "一般", category: "师德师风", stage: "待办" },
  { id: "AQ-2024-038", date: "2024-07-22", province: "河南省", city: "许昌市", district: "魏都区", coordinates: [113.83, 34.03], severity: "一般", category: "师生聚集", stage: "待办" },
  { id: "AQ-2024-039", date: "2024-05-26", province: "陕西省", city: "宝鸡市", district: "金台区", coordinates: [107.15, 34.38], severity: "一般", category: "网络安全", stage: "待办" },
  { id: "AQ-2024-041", date: "2024-03-01", province: "四川省", city: "绵阳市", district: "涪城区", coordinates: [104.76, 31.46], severity: "一般", category: "群死群伤", stage: "待办" },
  { id: "AQ-2024-045", date: "2024-11-27", province: "辽宁省", city: "鞍山市", district: "铁东区", coordinates: [122.99, 41.09], severity: "一般", category: "网络安全", stage: "正在办" },
  { id: "AQ-2024-046", date: "2024-02-20", province: "湖北省", city: "襄阳市", district: "襄城区", coordinates: [112.14, 32.01], severity: "一般", category: "意识形态", stage: "已办" },
  { id: "AQ-2024-050", date: "2024-10-21", province: "山东省", city: "潍坊市", district: "奎文区", coordinates: [119.13, 36.71], severity: "一般", category: "师生聚集", stage: "正在办" },
  { id: "AQ-2024-052", date: "2024-01-13", province: "北京市", city: "北京市", district: "西城区", coordinates: [116.37, 39.91], severity: "一般", category: "意识形态", stage: "正在办" },
  { id: "AQ-2024-054", date: "2024-10-11", province: "山东省", city: "济南市", district: "槐荫区", coordinates: [116.94, 36.65], severity: "一般", category: "校园安全", stage: "待办" },
  { id: "AQ-2024-059", date: "2024-12-08", province: "河北省", city: "石家庄市", district: "桥西区", coordinates: [114.47, 38.03], severity: "一般", category: "群死群伤", stage: "待办" },
  { id: "AQ-2024-060", date: "2024-07-07", province: "湖南省", city: "株洲市", district: "天元区", coordinates: [113.13, 27.83], severity: "一般", category: "校园安全", stage: "待办" },
  { id: "AQ-2024-064", date: "2024-11-08", province: "四川省", city: "南充市", district: "高坪区", coordinates: [106.12, 30.78], severity: "一般", category: "意识形态", stage: "已办" },
  { id: "AQ-2024-066", date: "2024-01-24", province: "四川省", city: "泸州市", district: "龙马潭区", coordinates: [105.44, 28.91], severity: "一般", category: "校园安全", stage: "正在办" },
  { id: "AQ-2024-072", date: "2024-08-26", province: "黑龙江省", city: "哈尔滨市", district: "道里区", coordinates: [126.62, 45.76], severity: "一般", category: "校园安全", stage: "待办" },
  { id: "AQ-2024-077", date: "2024-10-20", province: "黑龙江省", city: "大庆市", district: "萨尔图区", coordinates: [125.02, 46.59], severity: "特别严重", category: "群死群伤", stage: "待办" },
  { id: "AQ-2024-078", date: "2024-12-10", province: "陕西省", city: "西安市", district: "碑林区", coordinates: [108.97, 34.26], severity: "严重", category: "校园安全", stage: "已办" },
  { id: "AQ-2024-079", date: "2024-01-22", province: "吉林省", city: "吉林市", district: "船营区", coordinates: [126.54, 43.84], severity: "一般", category: "师德师风", stage: "已办" },
  { id: "AQ-2024-083", date: "2024-01-22", province: "江苏省", city: "南京市", district: "秦淮区", coordinates: [118.8, 32.02], severity: "一般", category: "群死群伤", stage: "正在办" },
  { id: "AQ-2024-087", date: "2024-07-17", province: "山东省", city: "济宁市", district: "任城区", coordinates: [116.6, 35.42], severity: "特别严重", category: "网络安全", stage: "正在办" },
  { id: "AQ-2024-088", date: "2024-02-10", province: "云南省", city: "曲靖市", district: "沾益区", coordinates: [103.82, 25.6], severity: "一般", category: "意识形态", stage: "正在办" },
  { id: "AQ-2024-095", date: "2024-03-13", province: "云南省", city: "大理市", district: "大理古城", coordinates: [100.17, 25.7], severity: "严重", category: "群死群伤", stage: "正在办" },
  { id: "AQ-2024-096", date: "2024-07-16", province: "河南省", city: "郑州市", district: "中原区", coordinates: [113.61, 34.75], severity: "严重", category: "校园安全", stage: "已办" },
  { id: "AQ-2025-002", date: "2025-07-01", province: "广西壮族自治区", city: "南宁市", district: "青秀区", coordinates: [108.51, 22.82], severity: "一般", category: "师生聚集", stage: "正在办" },
  { id: "AQ-2025-007", date: "2025-08-25", province: "黑龙江省", city: "大庆市", district: "让胡路区", coordinates: [124.86, 46.65], severity: "一般", category: "师德师风", stage: "已办" },
  { id: "AQ-2025-008", date: "2025-12-26", province: "黑龙江省", city: "哈尔滨市", district: "南岗区", coordinates: [126.67, 45.76], severity: "严重", category: "师生聚集", stage: "正在办" },
  { id: "AQ-2025-009", date: "2025-03-03", province: "江西省", city: "赣州市", district: "章贡区", coordinates: [114.94, 25.83], severity: "特别严重", category: "网络安全", stage: "正在办" },
  { id: "AQ-2025-013", date: "2025-08-04", province: "江苏省", city: "无锡市", district: "锡山区", coordinates: [120.36, 31.59], severity: "一般", category: "师德师风", stage: "正在办" },
  { id: "AQ-2025-014", date: "2025-08-08", province: "四川省", city: "德阳市", district: "罗江区", coordinates: [104.51, 31.31], severity: "严重", category: "师生聚集", stage: "待办" },
  { id: "AQ-2025-019", date: "2025-01-01", province: "广东省", city: "珠海市", district: "金湾区", coordinates: [113.36, 22.15], severity: "一般", category: "师德师风", stage: "待办" },
  { id: "AQ-2025-020", date: "2025-10-08", province: "云南省", city: "昆明市", district: "盘龙区", coordinates: [102.75, 25.03], severity: "一般", category: "师生聚集", stage: "已办" },
  { id: "AQ-2025-022", date: "2025-03-15", province: "重庆市", city: "重庆市", district: "沙坪坝区", coordinates: [106.46, 29.54], severity: "一般", category: "意识形态", stage: "待办" },
  { id: "AQ-2025-024", date: "2025-08-14", province: "广西壮族自治区", city: "桂林市", district: "秀峰区", coordinates: [110.3, 25.28], severity: "领导批示", category: "校园安全", stage: "正在办" },
  { id: "AQ-2025-026", date: "2025-09-23", province: "江苏省", city: "徐州市", district: "云龙区", coordinates: [117.25, 34.25], severity: "严重", category: "师生聚集", stage: "正在办" },
  { id: "AQ-2025-029", date: "2025-10-18", province: "上海市", city: "上海市", district: "黄浦区", coordinates: [121.49, 31.23], severity: "严重", category: "群死群伤", stage: "待办" },
  { id: "AQ-2025-032", date: "2025-05-23", province: "山东省", city: "烟台市", district: "芝罘区", coordinates: [121.4, 37.54], severity: "一般", category: "师生聚集", stage: "待办" },
  { id: "AQ-2025-040", date: "2025-05-13", province: "四川省", city: "成都市", district: "武侯区", coordinates: [104.05, 30.64], severity: "严重", category: "意识形态", stage: "已办" },
  { id: "AQ-2025-042", date: "2025-05-13", province: "北京市", city: "北京市", district: "东城区", coordinates: [116.42, 39.93], severity: "一般", category: "校园安全", stage: "正在办" },
  { id: "AQ-2025-043", date: "2025-02-20", province: "山东省", city: "烟台市", district: "莱山区", coordinates: [121.45, 37.51], severity: "领导批示", category: "师德师风", stage: "正在办" },
  { id: "AQ-2025-044", date: "2025-12-17", province: "河北省", city: "石家庄市", district: "长安区", coordinates: [114.54, 38.05], severity: "一般", category: "师生聚集", stage: "正在办" },
  { id: "AQ-2025-047", date: "2025-04-21", province: "河南省", city: "洛阳市", district: "西工区", coordinates: [112.44, 34.66], severity: "严重", category: "群死群伤", stage: "正在办" },
  { id: "AQ-2025-051", date: "2025-11-04", province: "江苏省", city: "常州市", district: "天宁区", coordinates: [119.97, 31.75], severity: "严重", category: "网络安全", stage: "正在办" },
  { id: "AQ-2025-053", date: "2025-09-26", province: "上海市", city: "上海市", district: "徐汇区", coordinates: [121.44, 31.19], severity: "一般", category: "群死群伤", stage: "已办" },
  { id: "AQ-2025-055", date: "2025-12-22", province: "福建省", city: "泉州市", district: "鲤城区", coordinates: [118.59, 24.91], severity: "严重", category: "师德师风", stage: "待办" },
  { id: "AQ-2025-057", date: "2025-09-17", province: "云南省", city: "曲靖市", district: "麒麟区", coordinates: [103.8, 25.5], severity: "一般", category: "网络安全", stage: "正在办" },
  { id: "AQ-2025-061", date: "2025-01-02", province: "广西壮族自治区", city: "桂林市", district: "七星区", coordinates: [110.32, 25.25], severity: "一般", category: "师德师风", stage: "已办" },
  { id: "AQ-2025-062", date: "2025-04-23", province: "四川省", city: "绵阳市", district: "游仙区", coordinates: [104.77, 31.47], severity: "领导批示", category: "师生聚集", stage: "待办" },
  { id: "AQ-2025-065", date: "2025-07-25", province: "安徽省", city: "蚌埠市", district: "蚌山区", coordinates: [117.38, 32.92], severity: "一般", category: "群死群伤", stage: "待办" },
  { id: "AQ-2025-067", date: "2025-06-21", province: "福建省", city: "厦门市", district: "湖里区", coordinates: [118.09, 24.51], severity: "一般", category: "师德师风", stage: "已办" },
  { id: "AQ-2025-068", date: "2025-02-28", province: "江西省", city: "南昌市", district: "西湖区", coordinates: [115.88, 28.66], severity: "一般", category: "师生聚集", stage: "待办" },
  { id: "AQ-2025-070", date: "2025-06-23", province: "广东省", city: "佛山市", district: "禅城区", coordinates: [113.12, 23.02], severity: "领导批示", category: "意识形态", stage: "正在办" },
  { id: "AQ-2025-074", date: "2025-06-08", province: "河北省", city: "保定市", district: "莲池区", coordinates: [115.5, 38.88], severity: "严重", category: "师生聚集", stage: "正在办" },
  { id: "AQ-2025-075", date: "2025-10-02", province: "四川省", city: "泸州市", district: "江阳区", coordinates: [105.45, 28.88], severity: "领导批示", category: "网络安全", stage: "待办" },
  { id: "AQ-2025-076", date: "2025-10-15", province: "安徽省", city: "合肥市", district: "包河区", coordinates: [117.31, 31.79], severity: "一般", category: "意识形态", stage: "正在办" },
  { id: "AQ-2025-080", date: "2025-04-19", province: "福建省", city: "福州市", district: "鼓楼区", coordinates: [119.3, 26.08], severity: "一般", category: "师生聚集", stage: "正在办" },
  { id: "AQ-2025-081", date: "2025-01-07", province: "吉林省", city: "长春市", district: "南关区", coordinates: [125.34, 43.86], severity: "特别严重", category: "网络安全", stage: "已办" },
  { id: "AQ-2025-082", date: "2025-07-25", province: "山东省", city: "青岛市", district: "市北区", coordinates: [120.38, 36.09], severity: "一般", category: "意识形态", stage: "已办" },
  { id: "AQ-2025-084", date: "2025-07-28", province: "江苏省", city: "南京市", district: "玄武区", coordinates: [118.8, 32.05], severity: "严重", category: "校园安全", stage: "已办" },
  { id: "AQ-2025-089", date: "2025-12-15", province: "安徽省", city: "蚌埠市", district: "禹会区", coordinates: [117.34, 32.93], severity: "特别严重", category: "群死群伤", stage: "正在办" },
  { id: "AQ-2025-090", date: "2025-03-14", province: "河北省", city: "保定市", district: "竞秀区", coordinates: [115.47, 38.88], severity: "特别严重", category: "校园安全", stage: "正在办" },
  { id: "AQ-2025-093", date: "2025-02-08", province: "湖北省", city: "武汉市", district: "江汉区", coordinates: [114.27, 30.6], severity: "一般", category: "网络安全", stage: "待办" },
  { id: "AQ-2025-094", date: "2025-02-16", province: "浙江省", city: "温州市", district: "龙湾区", coordinates: [120.81, 27.93], severity: "一般", category: "意识形态", stage: "已办" },
  { id: "AQ-2025-097", date: "2025-11-15", province: "北京市", city: "北京市", district: "海淀区", coordinates: [116.32, 39.95], severity: "严重", category: "师德师风", stage: "正在办" },
  { id: "AQ-2025-099", date: "2025-11-28", province: "广东省", city: "珠海市", district: "香洲区", coordinates: [113.55, 22.27], severity: "一般", category: "网络安全", stage: "正在办" },
  { id: "AQ-2025-100", date: "2025-01-05", province: "河南省", city: "许昌市", district: "建安区", coordinates: [113.82, 34.12], severity: "严重", category: "意识形态", stage: "待办" },
  { id: "AQ-2026-012", date: "2026-04-28", province: "云南省", city: "大理市", district: "下关镇", coordinates: [100.23, 25.59], severity: "特别严重", category: "校园安全", stage: "已办" },
  { id: "AQ-2026-015", date: "2026-05-16", province: "重庆市", city: "重庆市", district: "渝中区", coordinates: [106.57, 29.56], severity: "一般", category: "网络安全", stage: "待办" },
  { id: "AQ-2026-016", date: "2026-01-20", province: "天津市", city: "天津市", district: "和平区", coordinates: [117.21, 39.12], severity: "一般", category: "意识形态", stage: "待办" },
  { id: "AQ-2026-021", date: "2026-03-14", province: "江苏省", city: "常州市", district: "武进区", coordinates: [119.94, 31.7], severity: "严重", category: "网络安全", stage: "待办" },
  { id: "AQ-2026-023", date: "2026-02-27", province: "陕西省", city: "西安市", district: "雁塔区", coordinates: [108.95, 34.22], severity: "一般", category: "群死群伤", stage: "已办" },
  { id: "AQ-2026-027", date: "2026-04-15", province: "重庆市", city: "重庆市", district: "江北区", coordinates: [106.57, 29.61], severity: "一般", category: "网络安全", stage: "待办" },
  { id: "AQ-2026-028", date: "2026-05-15", province: "辽宁省", city: "大连市", district: "西岗区", coordinates: [121.61, 38.91], severity: "特别严重", category: "意识形态", stage: "已办" },
  { id: "AQ-2026-034", date: "2026-05-25", province: "四川省", city: "成都市", district: "锦江区", coordinates: [104.09, 30.66], severity: "特别严重", category: "意识形态", stage: "已办" },
  { id: "AQ-2026-048", date: "2026-06-27", province: "河南省", city: "郑州市", district: "金水区", coordinates: [113.66, 34.8], severity: "严重", category: "校园安全", stage: "正在办" },
  { id: "AQ-2026-049", date: "2026-04-06", province: "天津市", city: "天津市", district: "南开区", coordinates: [117.16, 39.14], severity: "一般", category: "师德师风", stage: "正在办" },
  { id: "AQ-2026-056", date: "2026-02-15", province: "陕西省", city: "咸阳市", district: "秦都区", coordinates: [108.72, 34.34], severity: "一般", category: "师生聚集", stage: "正在办" },
  { id: "AQ-2026-058", date: "2026-02-24", province: "浙江省", city: "绍兴市", district: "柯桥区", coordinates: [120.5, 30.08], severity: "一般", category: "意识形态", stage: "已办" },
  { id: "AQ-2026-063", date: "2026-04-24", province: "浙江省", city: "嘉兴市", district: "南湖区", coordinates: [120.75, 30.77], severity: "一般", category: "网络安全", stage: "正在办" },
  { id: "AQ-2026-069", date: "2026-03-18", province: "广东省", city: "深圳市", district: "罗湖区", coordinates: [114.13, 22.55], severity: "一般", category: "网络安全", stage: "正在办" },
  { id: "AQ-2026-071", date: "2026-06-08", province: "辽宁省", city: "鞍山市", district: "铁西区", coordinates: [122.97, 41.12], severity: "特别严重", category: "群死群伤", stage: "待办" },
  { id: "AQ-2026-073", date: "2026-01-18", province: "江苏省", city: "徐州市", district: "鼓楼区", coordinates: [117.19, 34.27], severity: "一般", category: "师德师风", stage: "正在办" },
  { id: "AQ-2026-085", date: "2026-06-21", province: "河南省", city: "开封市", district: "顺河回族区", coordinates: [114.36, 34.8], severity: "一般", category: "师德师风", stage: "正在办" },
  { id: "AQ-2026-086", date: "2026-06-09", province: "山东省", city: "潍坊市", district: "潍城区", coordinates: [119.1, 36.71], severity: "一般", category: "师生聚集", stage: "已办" },
  { id: "AQ-2026-091", date: "2026-03-17", province: "湖南省", city: "株洲市", district: "芦淞区", coordinates: [113.15, 27.79], severity: "一般", category: "师德师风", stage: "已办" },
  { id: "AQ-2026-092", date: "2026-03-27", province: "广东省", city: "佛山市", district: "南海区", coordinates: [113.14, 23.03], severity: "一般", category: "师生聚集", stage: "待办" },
  { id: "AQ-2026-098", date: "2026-02-20", province: "广东省", city: "广州市", district: "海珠区", coordinates: [113.26, 23.1], severity: "一般", category: "师生聚集", stage: "已办" },
];

export const provinceAdcodes: Record<string, number> = {
  "上海市": 310000,
  "云南省": 530000,
  "北京市": 110000,
  "吉林省": 220000,
  "四川省": 510000,
  "天津市": 120000,
  "安徽省": 340000,
  "山东省": 370000,
  "广东省": 440000,
  "广西壮族自治区": 450000,
  "江苏省": 320000,
  "江西省": 360000,
  "河北省": 130000,
  "河南省": 410000,
  "浙江省": 330000,
  "湖北省": 420000,
  "湖南省": 430000,
  "福建省": 350000,
  "辽宁省": 210000,
  "重庆市": 500000,
  "陕西省": 610000,
  "黑龙江省": 230000,
};

export const cityCoordinates: Record<string, Record<string, [number, number]>> = {
  "上海市": {
    "上海市": [121.5, 31.2],
  },
  "云南省": {
    "大理市": [100.23, 25.59],
    "昆明市": [102.72, 25.04],
    "曲靖市": [103.8, 25.49],
  },
  "北京市": {
    "北京市": [116.4, 39.9],
  },
  "吉林省": {
    "吉林市": [126.55, 43.84],
    "长春市": [125.32, 43.9],
  },
  "四川省": {
    "南充市": [106.11, 30.84],
    "德阳市": [104.4, 31.13],
    "成都市": [104.07, 30.57],
    "泸州市": [105.44, 28.88],
    "绵阳市": [104.73, 31.47],
  },
  "天津市": {
    "天津市": [117.2, 39.1],
  },
  "安徽省": {
    "合肥市": [117.25, 31.83],
    "芜湖市": [118.38, 31.33],
    "蚌埠市": [117.39, 32.92],
  },
  "山东省": {
    "济南市": [117.0, 36.65],
    "济宁市": [116.59, 35.42],
    "潍坊市": [119.16, 36.71],
    "烟台市": [121.45, 37.46],
    "青岛市": [120.38, 36.07],
  },
  "广东省": {
    "东莞市": [113.75, 23.05],
    "佛山市": [113.12, 23.02],
    "广州市": [113.26, 23.13],
    "深圳市": [114.07, 22.55],
    "珠海市": [113.57, 22.27],
  },
  "广西壮族自治区": {
    "南宁市": [108.37, 22.82],
    "柳州市": [109.42, 24.33],
    "桂林市": [110.3, 25.27],
  },
  "江苏省": {
    "南京市": [118.8, 32.06],
    "常州市": [119.97, 31.81],
    "徐州市": [117.2, 34.26],
    "无锡市": [120.31, 31.49],
    "苏州市": [120.59, 31.3],
  },
  "江西省": {
    "九江市": [115.99, 29.67],
    "南昌市": [115.86, 28.68],
    "赣州市": [114.94, 25.83],
  },
  "河北省": {
    "保定市": [115.49, 38.87],
    "唐山市": [118.18, 39.63],
    "石家庄市": [114.5, 38.05],
  },
  "河南省": {
    "开封市": [114.31, 34.8],
    "洛阳市": [112.45, 34.62],
    "许昌市": [113.85, 34.04],
    "郑州市": [113.65, 34.76],
  },
  "浙江省": {
    "嘉兴市": [120.76, 30.77],
    "宁波市": [121.54, 29.87],
    "杭州市": [120.21, 30.25],
    "温州市": [120.7, 28.0],
    "绍兴市": [120.58, 30.0],
  },
  "湖北省": {
    "宜昌市": [111.29, 30.69],
    "武汉市": [114.31, 30.6],
    "襄阳市": [112.12, 32.01],
  },
  "湖南省": {
    "株洲市": [113.13, 27.83],
    "湘潭市": [112.94, 27.83],
    "长沙市": [112.94, 28.23],
  },
  "福建省": {
    "厦门市": [118.09, 24.48],
    "泉州市": [118.59, 24.91],
    "福州市": [119.3, 26.07],
  },
  "辽宁省": {
    "大连市": [121.61, 38.91],
    "沈阳市": [123.43, 41.8],
    "鞍山市": [122.99, 41.11],
  },
  "重庆市": {
    "重庆市": [106.5, 29.6],
  },
  "陕西省": {
    "咸阳市": [108.71, 34.33],
    "宝鸡市": [107.15, 34.37],
    "西安市": [108.94, 34.26],
  },
  "黑龙江省": {
    "哈尔滨市": [126.54, 45.8],
    "大庆市": [125.1, 46.59],
  },
};

export const districtCoordinates: Record<string, Record<string, Record<string, [number, number]>>> = {
  "上海市": {
    "上海市": {
      "黄浦区": [121.49, 31.23],
      "徐汇区": [121.44, 31.19],
      "浦东新区": [121.55, 31.22],
    },
  },
  "云南省": {
    "大理市": {
      "大理古城": [100.17, 25.7],
      "下关镇": [100.23, 25.59],
    },
    "昆明市": {
      "五华区": [102.71, 25.05],
      "盘龙区": [102.75, 25.03],
    },
    "曲靖市": {
      "麒麟区": [103.8, 25.5],
      "沾益区": [103.82, 25.6],
    },
  },
  "北京市": {
    "北京市": {
      "海淀区": [116.32, 39.95],
      "朝阳区": [116.46, 39.92],
      "东城区": [116.42, 39.93],
      "西城区": [116.37, 39.91],
    },
  },
  "吉林省": {
    "吉林市": {
      "船营区": [126.54, 43.84],
      "昌邑区": [126.59, 43.88],
    },
    "长春市": {
      "朝阳区": [125.3, 43.83],
      "南关区": [125.34, 43.86],
    },
  },
  "四川省": {
    "南充市": {
      "顺庆区": [106.09, 30.8],
      "高坪区": [106.12, 30.78],
    },
    "德阳市": {
      "旌阳区": [104.39, 31.14],
      "罗江区": [104.51, 31.31],
    },
    "成都市": {
      "锦江区": [104.09, 30.66],
      "武侯区": [104.05, 30.64],
    },
    "泸州市": {
      "江阳区": [105.45, 28.88],
      "龙马潭区": [105.44, 28.91],
    },
    "绵阳市": {
      "涪城区": [104.76, 31.46],
      "游仙区": [104.77, 31.47],
    },
  },
  "天津市": {
    "天津市": {
      "和平区": [117.21, 39.12],
      "河东区": [117.23, 39.12],
      "南开区": [117.16, 39.14],
    },
  },
  "安徽省": {
    "合肥市": {
      "庐阳区": [117.27, 31.88],
      "包河区": [117.31, 31.79],
    },
    "芜湖市": {
      "镜湖区": [118.38, 31.34],
      "弋江区": [118.38, 31.31],
    },
    "蚌埠市": {
      "蚌山区": [117.38, 32.92],
      "禹会区": [117.34, 32.93],
    },
  },
  "山东省": {
    "济南市": {
      "历下区": [117.08, 36.67],
      "市中区": [116.99, 36.65],
      "槐荫区": [116.94, 36.65],
    },
    "济宁市": {
      "任城区": [116.6, 35.42],
      "兖州区": [116.78, 35.55],
    },
    "潍坊市": {
      "奎文区": [119.13, 36.71],
      "潍城区": [119.1, 36.71],
    },
    "烟台市": {
      "芝罘区": [121.4, 37.54],
      "莱山区": [121.45, 37.51],
    },
    "青岛市": {
      "市南区": [120.39, 36.07],
      "市北区": [120.38, 36.09],
    },
  },
  "广东省": {
    "东莞市": {
      "莞城区": [113.75, 23.05],
      "南城区": [113.74, 23.02],
    },
    "佛山市": {
      "禅城区": [113.12, 23.02],
      "南海区": [113.14, 23.03],
    },
    "广州市": {
      "天河区": [113.36, 23.13],
      "越秀区": [113.27, 23.13],
      "海珠区": [113.26, 23.1],
    },
    "深圳市": {
      "南山区": [113.93, 22.53],
      "福田区": [114.06, 22.52],
      "罗湖区": [114.13, 22.55],
    },
    "珠海市": {
      "香洲区": [113.55, 22.27],
      "金湾区": [113.36, 22.15],
    },
  },
  "广西壮族自治区": {
    "南宁市": {
      "青秀区": [108.51, 22.82],
      "兴宁区": [108.38, 22.87],
    },
    "柳州市": {
      "城中区": [109.41, 24.32],
      "鱼峰区": [109.45, 24.28],
    },
    "桂林市": {
      "秀峰区": [110.3, 25.28],
      "七星区": [110.32, 25.25],
    },
  },
  "江苏省": {
    "南京市": {
      "玄武区": [118.8, 32.05],
      "秦淮区": [118.8, 32.02],
    },
    "常州市": {
      "天宁区": [119.97, 31.75],
      "武进区": [119.94, 31.7],
    },
    "徐州市": {
      "云龙区": [117.25, 34.25],
      "鼓楼区": [117.19, 34.27],
    },
    "无锡市": {
      "梁溪区": [120.3, 31.57],
      "锡山区": [120.36, 31.59],
    },
    "苏州市": {
      "姑苏区": [120.62, 31.31],
      "吴中区": [120.63, 31.27],
    },
  },
  "江西省": {
    "九江市": {
      "浔阳区": [115.99, 29.73],
      "濂溪区": [116.01, 29.68],
    },
    "南昌市": {
      "东湖区": [115.9, 28.69],
      "西湖区": [115.88, 28.66],
    },
    "赣州市": {
      "章贡区": [114.94, 25.83],
      "南康区": [114.75, 25.66],
    },
  },
  "河北省": {
    "保定市": {
      "竞秀区": [115.47, 38.88],
      "莲池区": [115.5, 38.88],
    },
    "唐山市": {
      "路北区": [118.18, 39.62],
      "路南区": [118.17, 39.63],
    },
    "石家庄市": {
      "长安区": [114.54, 38.05],
      "桥西区": [114.47, 38.03],
    },
  },
  "河南省": {
    "开封市": {
      "龙亭区": [114.36, 34.8],
      "顺河回族区": [114.36, 34.8],
    },
    "洛阳市": {
      "西工区": [112.44, 34.66],
      "涧西区": [112.41, 34.66],
    },
    "许昌市": {
      "魏都区": [113.83, 34.03],
      "建安区": [113.82, 34.12],
    },
    "郑州市": {
      "金水区": [113.66, 34.8],
      "中原区": [113.61, 34.75],
    },
  },
  "浙江省": {
    "嘉兴市": {
      "南湖区": [120.75, 30.77],
      "秀洲区": [120.71, 30.76],
    },
    "宁波市": {
      "鄞州区": [121.55, 29.82],
      "海曙区": [121.55, 29.86],
    },
    "杭州市": {
      "西湖区": [120.13, 30.26],
      "上城区": [120.18, 30.25],
    },
    "温州市": {
      "鹿城区": [120.66, 28.01],
      "龙湾区": [120.81, 27.93],
    },
    "绍兴市": {
      "越城区": [120.59, 30.0],
      "柯桥区": [120.5, 30.08],
    },
  },
  "湖北省": {
    "宜昌市": {
      "西陵区": [111.28, 30.71],
      "伍家岗区": [111.36, 30.64],
    },
    "武汉市": {
      "武昌区": [114.31, 30.55],
      "江汉区": [114.27, 30.6],
    },
    "襄阳市": {
      "襄城区": [112.14, 32.01],
      "樊城区": [112.14, 32.04],
    },
  },
  "湖南省": {
    "株洲市": {
      "天元区": [113.13, 27.83],
      "芦淞区": [113.15, 27.79],
    },
    "湘潭市": {
      "雨湖区": [112.91, 27.86],
      "岳塘区": [112.96, 27.82],
    },
    "长沙市": {
      "岳麓区": [112.93, 28.23],
      "芙蓉区": [113.04, 28.18],
    },
  },
  "福建省": {
    "厦门市": {
      "思明区": [118.09, 24.46],
      "湖里区": [118.09, 24.51],
    },
    "泉州市": {
      "鲤城区": [118.59, 24.91],
      "丰泽区": [118.61, 24.89],
    },
    "福州市": {
      "鼓楼区": [119.3, 26.08],
      "台江区": [119.32, 26.06],
    },
  },
  "辽宁省": {
    "大连市": {
      "中山区": [121.65, 38.92],
      "西岗区": [121.61, 38.91],
    },
    "沈阳市": {
      "和平区": [123.42, 41.79],
      "沈河区": [123.46, 41.8],
    },
    "鞍山市": {
      "铁东区": [122.99, 41.09],
      "铁西区": [122.97, 41.12],
    },
  },
  "重庆市": {
    "重庆市": {
      "渝中区": [106.57, 29.56],
      "江北区": [106.57, 29.61],
      "沙坪坝区": [106.46, 29.54],
    },
  },
  "陕西省": {
    "咸阳市": {
      "秦都区": [108.72, 34.34],
      "渭城区": [108.73, 34.36],
    },
    "宝鸡市": {
      "渭滨区": [107.16, 34.36],
      "金台区": [107.15, 34.38],
    },
    "西安市": {
      "雁塔区": [108.95, 34.22],
      "碑林区": [108.97, 34.26],
    },
  },
  "黑龙江省": {
    "哈尔滨市": {
      "道里区": [126.62, 45.76],
      "南岗区": [126.67, 45.76],
    },
    "大庆市": {
      "萨尔图区": [125.02, 46.59],
      "让胡路区": [124.86, 46.65],
    },
  },
};