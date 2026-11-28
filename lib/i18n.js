const LANGS = [
  { code: 'en', label: 'EN' },
  { code: 'th', label: 'TH' },
  { code: 'ru', label: 'RU' },
  { code: 'zh', label: '中文' },
  { code: 'ar', label: 'AR' }
];

const UI = {
  en: { food: 'Food Menu', drinks: 'Drinks Menu', wine: 'Wine Menu', promo: 'Promotion', back: 'Back', menu: 'Menu', from: 'From', callStaff: 'Call Staff', callStaffSent: 'Staff notified', allergyNotice: 'Please inform our service team before placing your order\nif a person in your party has a food allergy or any dietary requirements.', dietSpicy: 'Spicy', dietGlutenFree: 'Gluten-Free', dietVegan: 'Vegan', dietContainsPork: 'Contains Pork', dietContainsShellfish: 'Contains Shellfish', dietLegendTitle: 'Dietary Information', mealLunch: 'Lunch Menu', mealDinner: 'Dinner Menu', board: 'Half Board & Full Board', boardOverview: 'Overview', boardOpt1: 'Option 1', boardOpt2: 'Option 2', boardOpt3: 'Option 3', boardDrinks: 'All-Inclusive Drinks', boardVeg: 'Vegetarian Options Available', themeNight: 'Theme Night' },
  th: { food: 'เมนูอาหาร', drinks: 'เมนูเครื่องดื่ม', wine: 'เมนูไวน์', promo: 'โปรโมชน์', back: 'กลบ', menu: 'เมนู', from: 'เริ่มต้น', callStaff: 'เรียกพนักงาน', callStaffSent: 'แจ้งพนักงานแล้ว', allergyNotice: 'กรุณาแจ้งพนักงานบริการก่อนสั่งอาหาร\nหากมีผู้ร่วมโต๊ะแพ้อาหารหรือมีข้อกำหนดด้านอาหารเป็นพิเศษ', dietSpicy: 'เผ็ด', dietGlutenFree: 'ปราศจากกลูเตน', dietVegan: 'วีแกน', dietContainsPork: 'มีส่วนผสมของหมู', dietContainsShellfish: 'มีส่วนผสมของสัตว์มีเปลือก', dietLegendTitle: 'ข้อมูลด้านอาหาร', mealLunch: 'เมนูมื้อกลางวัน', mealDinner: 'เมนูมื้อค่ำ', board: 'ฮาล์ฟบอร์ด & ฟูลบอร์ด', boardOverview: 'ภาพรวม', boardOpt1: 'ออปชัน 1', boardOpt2: 'ออปชัน 2', boardOpt3: 'ออปชัน 3', boardDrinks: 'เครื่องดื่มออลอินคลูซีฟ', boardVeg: 'มีตัวเลือกมังสวิรัติ', themeNight: 'ธีมไนท์' },
  ru: { food: 'Меню еды', drinks: 'Меню напитков', wine: 'Винная карта', promo: 'Акция', back: 'Назад', menu: 'Меню', from: 'От', callStaff: 'Позвать официанта', callStaffSent: 'Официант уведомлён', allergyNotice: 'Пожалуйста, сообщите нашему персоналу перед заказом,\nесли у кого-то из вашей компании пищевая аллергия или особые диетические потребности.', dietSpicy: 'Острое', dietGlutenFree: 'Без глютена', dietVegan: 'Веганское', dietContainsPork: 'Содержит свинину', dietContainsShellfish: 'Содержит моллюсков', dietLegendTitle: 'Информация о составе', mealLunch: 'Обеденное меню', mealDinner: 'Ужин', board: 'Полупансион и полный пансион', boardOverview: 'Обзор', boardOpt1: 'Вариант 1', boardOpt2: 'Вариант 2', boardOpt3: 'Вариант 3', boardDrinks: 'Напитки «всё включено»', boardVeg: 'Есть вегетарианские варианты', themeNight: 'Тематические вечера' },
  zh: { food: '食品菜单', drinks: '饮品菜单', wine: '酒单', promo: '促销', back: '返回', menu: '菜单', from: '起', callStaff: '呼叫服务员', callStaffSent: '已通知服务员', allergyNotice: '如您的同伴有食物过敏或特殊饮食需求，\n请在点餐前告知我们的服务人员。', dietSpicy: '辣', dietGlutenFree: '无麸质', dietVegan: '纯素', dietContainsPork: '含猪肉', dietContainsShellfish: '含贝类海鲜', dietLegendTitle: '饮食信息', mealLunch: '午餐菜单', mealDinner: '晚餐菜单', board: '半膳与全膳套餐', boardOverview: '概览', boardOpt1: '选项 1', boardOpt2: '选项 2', boardOpt3: '选项 3', boardDrinks: '全包饮品', boardVeg: '提供素食选择', themeNight: '主题之夜' },
  ar: { food: 'قائمة الطعام', drinks: 'قائمة المشروبات', wine: 'قائمة النبيذ', promo: 'عروض', back: 'رجوع', menu: 'القائمة', from: 'من', callStaff: 'استدعاء الموظف', callStaffSent: 'تم إبلاغ الموظف', allergyNotice: 'يرجى إبلاغ فريق الخدمة قبل تقديم الطلب\nإذا كان أحد أفراد مجموعتكم يعاني من حساسية غذائية أو له متطلبات غذائية خاصة.', dietSpicy: 'حار', dietGlutenFree: 'خالٍ من الغلوتين', dietVegan: 'نباتي صرف', dietContainsPork: 'يحتوي على لحم الخنزير', dietContainsShellfish: 'يحتوي على المحار', dietLegendTitle: 'معلومات غذائية', mealLunch: 'قائمة الغداء', mealDinner: 'قائمة العشاء', board: 'نصف إقامة وإقامة كاملة', boardOverview: 'نظرة عامة', boardOpt1: 'الخيار 1', boardOpt2: 'الخيار 2', boardOpt3: 'الخيار 3', boardDrinks: 'مشروبات شاملة', boardVeg: 'تتوفر خيارات نباتية', themeNight: 'ليالي خاصة' }
};

const UNIT_LABELS = {
  bottle: { en: 'Bottle', th: 'ขวด', ru: 'Бутылка', zh: '瓶', ar: 'زجاجة' },
  glass: { en: 'Glass', th: 'แก้ว', ru: 'Бокал', zh: '杯', ar: 'كأس' }
};

function t(obj, lang) {
  if (!obj) return '';
  return obj[lang] || obj.en || '';
}

function dirFor(lang) {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

function isValidLang(code) {
  return LANGS.some((l) => l.code === code);
}

module.exports = { LANGS, UI, UNIT_LABELS, t, dirFor, isValidLang };
