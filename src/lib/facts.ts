// Every fact on the page comes from the clinic's old preview (legacy branch of this repo:
// src/pages/*.tsx, src/components/Footer.tsx). Nothing is invented: no reviews, no ratings,
// no years-in-business claims, no result promises. Chinese is kept in Simplified, as the old site had it.
export type T = { en: string; zh: string };

export const FACTS = {
  name: "Yang's Health Therapeutic Clinic",
  zhName: "百医堂中医诊所",
  phone: "(604) 285-4968",
  tel: "tel:6042854968",
  email: "info@richmondacupuncturermt.ca",
  unit: { en: "Unit 1140, Lower Level, Parker Place", zh: "百家店商场 地下层 1140 号" },
  street: "4380 No. 3 Road, Richmond, BC V6X 3V7",
  hours: { en: "Monday – Sunday, 10:00am – 7:00pm", zh: "周一至周日 10:00 – 19:00" },
  hoursShort: { en: "Open daily 10–7", zh: "每天 10:00–19:00" },
  access: { en: "Easy to reach by car or the Canada Line.", zh: "自驾或乘坐天车加拿大线（Canada Line）均可到达。" },
};

export const MENU: { href: string; label: T }[] = [
  { href: "/about", label: { en: "About", zh: "关于我们" } },
  { href: "/rmt", label: { en: "Massage Therapy", zh: "注册按摩" } },
  { href: "/tcm", label: { en: "Chinese Medicine", zh: "中医治疗" } },
  { href: "/contact", label: { en: "Contact", zh: "联系我们" } },
];

export const INSURERS: T[] = [
  { en: "MSP", zh: "MSP" },
  { en: "WCB", zh: "WCB" },
  { en: "ICBC", zh: "ICBC" },
  { en: "Extended health", zh: "补充医疗保险" },
];

export const ICBC: T = {
  en: "ICBC: 24 sessions of acupuncture and RMT within 12 weeks after an accident. $0 user fee, no doctor referral needed.",
  zh: "ICBC 车险：车祸后 12 周内可享 24 次针灸／RMT 治疗，个人零付费，无需医生转介。",
};
export const MSP: T = {
  en: "MSP: $23.00 per visit, up to 10 combined visits a year.",
  zh: "MSP 报销：每次 $23，每年合计最多 10 次。",
};

export const TEAM = [
  {
    id: "celia",
    name: "Celia Yang",
    role: { en: "Registered Acupuncturist (R.Ac)", zh: "注册针灸师 (R.Ac)" },
    bio: {
      en: "Graduated from Chengdu University of Traditional Chinese Medicine. Focuses on TCM diagnosis and needle technique.",
      zh: "毕业于成都中医药大学。擅长中医诊断和针刺治疗，临床经验丰富。",
    },
    side: { en: "Chinese medicine", zh: "中医" },
  },
  {
    id: "philip",
    name: "Philip Lu",
    role: { en: "Registered Massage Therapist (RMT)", zh: "注册按摩治疗师 (RMT)" },
    bio: {
      en: "Graduated from the Vancouver College of Massage Therapy, with a background in Chinese acupressure from Chengdu University of TCM. Swedish massage, kinesiology and neurophysiology.",
      zh: "毕业于温哥华按摩治疗学院，并有成都中医药大学中医推拿背景，擅长瑞典式按摩、运动学和神经生理学。",
    },
    side: { en: "Massage therapy", zh: "按摩" },
  },
];

// The services, as the drawers of a medicine cabinet. Descriptions from the old TCM/RMT pages.
export const SERVICES = [
  {
    id: "rmt", zh: "按摩", img: "/images/rmt-massage-richmond.webp",
    name: { en: "Registered Massage Therapy", zh: "注册按摩治疗" },
    text: {
      en: "Work on muscles, connective tissue, tendons, ligaments and joints: Swedish relaxation, deep tissue, trigger-point and myofascial release, neuromuscular therapy, hydrotherapy.",
      zh: "针对肌肉、结缔组织、肌腱、韧带和关节：瑞典式放松、深层组织、激痛点与筋膜松解、神经肌肉疗法、冷热敷水疗。",
    },
  },
  {
    id: "acu", zh: "针灸", img: "/images/acupuncture-richmond.webp",
    name: { en: "Acupuncture", zh: "针灸" },
    text: {
      en: "Based on zang-fu organ theory and the meridians. Fine needles are placed to \u201cobtain the qi\u201d and bring yin and yang back into balance.",
      zh: "以脏腑理论和经络为基础，以细针刺入穴位“得气”，调理气血，平衡阴阳。",
    },
  },
  {
    id: "cup", zh: "拔罐", img: "/images/cupping-therapy.webp",
    name: { en: "Cupping", zh: "拔罐" },
    text: {
      en: "Glass or bamboo cups apply suction to the skin to improve circulation and relieve muscle tension.",
      zh: "以玻璃罐或竹罐在皮肤上形成负压，促进血液循环，放松肌肉紧张。",
    },
  },
  {
    id: "moxa", zh: "艾灸", img: "/images/moxibustion.webp",
    name: { en: "Moxibustion", zh: "艾灸" },
    text: {
      en: "Heat from burning moxa (mugwort) over acupoints, directly or over a slice of ginger or garlic.",
      zh: "点燃艾绒温热穴位，分直接灸与隔姜、隔蒜等间接灸法。",
    },
  },
  {
    id: "gua", zh: "刮痧", img: "/images/guasha.webp",
    name: { en: "Guasha", zh: "刮痧" },
    text: {
      en: "A smooth ceramic or horn tool is drawn over the skin to improve local circulation.",
      zh: "以光滑的瓷片或牛角板刮拭皮肤，促进局部血液循环。",
    },
  },
  {
    id: "foot", zh: "足疗", img: "/images/foot-reflexology.webp",
    name: { en: "Foot reflexology", zh: "足底按摩" },
    text: {
      en: "Pressure on specific points of the feet to relieve pain and restore energy.",
      zh: "按压足底特定反射区，缓解疼痛，恢复精力。",
    },
  },
];

export const RMT_RATES = [
  { dur: { en: "30 min", zh: "30 分钟" }, price: "$60.00" },
  { dur: { en: "45 min", zh: "45 分钟" }, price: "$85.00" },
  { dur: { en: "60 min", zh: "60 分钟" }, price: "$115.00" },
  { dur: { en: "90 min", zh: "90 分钟" }, price: "$165.00" },
];
export const TCM_RATE = { label: { en: "Standard rate, per hour", zh: "标准收费（每小时）" }, price: "$65.00" };

// What the clinic says it has experience with (old About page), placed on the chart.
// Zones are where each one sits on a back-view meridian chart. Acupoint names are the standard ones.
export type Zone = { id: string; label: T; cond: T; pt: { zh: string; py: string } };
export const ZONES: Zone[] = [
  { id: "head", label: { en: "Head", zh: "头部" }, cond: { en: "Headaches", zh: "头痛" }, pt: { zh: "风池", py: "Fengchi" } },
  { id: "neck", label: { en: "Neck", zh: "颈部" }, cond: { en: "Whiplash · disc herniation (C-spine)", zh: "挥鞭伤 · 颈椎间盘突出" }, pt: { zh: "大椎", py: "Dazhui" } },
  { id: "shoulder", label: { en: "Shoulder", zh: "肩部" }, cond: { en: "Frozen shoulder", zh: "肩周炎" }, pt: { zh: "肩井", py: "Jianjing" } },
  { id: "tos", label: { en: "Neck to arm", zh: "颈肩至手臂" }, cond: { en: "Thoracic outlet syndrome (TOS)", zh: "胸廓出口综合征 (TOS)" }, pt: { zh: "天宗", py: "Tianzong" } },
  { id: "low", label: { en: "Lower back", zh: "腰部" }, cond: { en: "Disc herniation (L-spine)", zh: "腰椎间盘突出" }, pt: { zh: "肾俞", py: "Shenshu" } },
  { id: "hip", label: { en: "Hip & leg", zh: "臀腿" }, cond: { en: "Sciatic nerve lesions", zh: "坐骨神经损伤" }, pt: { zh: "环跳", py: "Huantiao" } },
  { id: "arm", label: { en: "Elbow & arm", zh: "肘臂" }, cond: { en: "Sports injuries", zh: "运动损伤" }, pt: { zh: "曲池", py: "Quchi" } },
];
