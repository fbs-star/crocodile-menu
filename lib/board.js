// Half Board / Full Board / All-Inclusive content (from the Canva menu
// "Half Board & Full Board Food Menu Crocodile 2026"). Static content —
// photos are looked up at render time from published menu items by name
// (`match`), so they follow whatever photo the admin has set for that dish.
// diet flags use the same field names as DIETARY_DEFS (isVegan is the leaf icon,
// shown on this page as "Vegetarian Options Available").

const BASE = 'https://res.cloudinary.com/dhu7ip2i/image/upload/';

const BOARD = {
  servingTimes: { lunch: '12 pm. - 2 pm.', dinner: '6 pm. - 9 pm.' },
  packages: [
    { key: 'half', title: 'Half Board Package Options', when: 'Lunch or Dinner' },
    { key: 'full', title: 'Full Board Package Options', when: 'Lunch and Dinner' }
  ],
  options: [
    { tab: 'option1', label: 'Option 1', text: '1 Appetizer + 1 Main course' },
    { tab: 'option2', label: 'Option 2', text: '1 Burger and 1 Coke or Singha beer', note: 'Available only lunch 12 pm. - 2 pm.' },
    { tab: 'option3', label: 'Option 3', text: 'Flame grills or Theme nights' }
  ],
  option1: [
    {
      title: 'Salad & Appetizer',
      items: [
        { name: 'Cajun fried potato', desc: 'Crispy potato bites with Cajun spices and oil.', diet: ['isVegan'] },
        { name: 'Scallop salad', desc: 'Seared scallops, mixed greens, citrus dressing.', diet: ['isGlutenFree'] },
        { name: 'Cheese and bacon fries', desc: 'Loaded fries with melted cheese and crispy bacon.', diet: ['isVegan', 'containsPork'] },
        { name: 'Nachos', desc: 'Crunchy tortilla chips, melted cheese, salsa, sour cream.', diet: ['isVegan'] },
        { name: 'Caesar salad', desc: 'Romaine lettuce, parmesan, croutons, caesar dressing.', diet: ['isVegan', 'containsPork'] }
      ]
    },
    {
      title: 'Burger',
      items: [
        { name: 'Wagyu beef burger', desc: 'Wagyu beef patty, pickle, onion jam, B.L.T, onion and cheese.', match: 'Wagyu Beef Burger' },
        { name: 'Fried chicken burger', desc: 'Crispy chicken, fried mixed herbs and melted cheese.', match: 'Fried Chicken Burger' }
      ]
    },
    {
      title: 'Pizza',
      items: [
        { name: 'Margherita', desc: 'Fresh mozzarella, aged Parmesan, tomato sauce and fresh basil.', diet: ['isVegan'], match: 'Margherita' },
        { name: 'Hawaiian', desc: 'Phuket pineapple, pork ham, fresh tomato sauce and mozzarella cheese.', diet: ['containsPork'], match: 'Hawaiian' },
        { name: 'Meat lover', desc: 'Three kinds of Italian cured meat: pepperoni, Italian sausage and pork ham with tomato sauce and mozzarella cheese.', diet: ['containsPork'], match: 'Meat Lover' },
        { name: '4 cheeses', desc: 'Gorgonzola cheese, Brie cheese, Mozzarella cheese, Parmesan cheese.', match: '4 Cheeses' }
      ]
    },
    {
      title: 'Pasta',
      items: [
        { name: 'Classic carbonara', desc: 'Pasta with smoked bacon, Parmigiano Reggiano, black pepper.', diet: ['containsPork'], match: 'Classic Carbonara' },
        { name: 'Napolitana', desc: 'Pasta with tomato sauce and fresh basil.', diet: ['isVegan'] },
        { name: 'Bolognese', desc: 'Pasta with Italian beef and tomatoes ragout.', match: 'Bolognese' },
        { name: 'Pesto', desc: 'Pasta with basil pesto sauce with prawn.', diet: ['isVegan'], match: 'Pesto with Prawn' }
      ]
    }
  ],
  combos: {
    pick: 'Please select 1 Burger and 1 Coke or Singha beer',
    drinks: ['Coke', 'Singha beer'],
    items: [
      { name: 'Beef burger', match: 'Beef Burger' },
      { name: 'Fish burger', match: 'Fish Burger' },
      { name: 'Plant based burger', diet: ['isVegan'], match: 'Plant-Based Burger' },
      { name: 'Steak sandwich', match: 'Steak Sandwich' }
    ]
  },
  flame: {
    pick: 'Please select 1 Flame grills or Theme night',
    items: [
      { name: 'Beef Tenderloin' },
      { name: 'Sea bass fillet' },
      { name: 'Pork loin steak', diet: ['containsPork'] }
    ]
  },
  // Theme nights — same six nights, posters, times and translations as the Marisa
  // menu's Promotion > Theme Night tab (2026-11-28). Images are the shared Cloudinary posters.
  themeNights: [
    { day: "Monday", title: {"en": "Fisherman's Night", "th": "ค่ำคืนชาวประมง", "ru": "Ночь рыбака", "zh": "渔夫之夜", "ar": "ليلة الصياد"}, subtitle: {"en": "Every Monday / From : 6 PM - 10 PM", "th": "ทุกวันจันทร์ / เวลา 18:00 - 22:00 น.", "ru": "Каждый понедельник / С 18:00 до 22:00", "zh": "每周一 / 时间:18:00 - 22:00", "ar": "كل يوم اثنين / من الساعة 6 مساءً حتى 10 مساءً"}, image: BASE + "v1794379161/marisa-menu/iw8lxusq5peearvvxneg.jpg", details: [BASE + "v1794379163/marisa-menu/j3ltpnucuxiut26ljdkz.jpg"] },
    { day: "Tuesday", title: {"en": "Asian Night Buffet", "th": "เอเชียนไนท์ บุฟเฟต์", "ru": "Азиатский вечер — буфет", "zh": "亚洲之夜自助餐", "ar": "بوفيه الليلة الآسيوية"}, subtitle: {"en": "Every Tuesday / From : 6 PM - 10 PM", "th": "ทุกวันอังคาร / เวลา 18:00 - 22:00 น.", "ru": "Каждый вторник / С 18:00 до 22:00", "zh": "每周二 / 时间:18:00 - 22:00", "ar": "كل يوم ثلاثاء / من الساعة 6 مساءً حتى 10 مساءً"}, image: BASE + "v1794379165/marisa-menu/ugjz1ftmuage9pgbgpdk.jpg", details: [BASE + "v1794379167/marisa-menu/losadt8ixebegt9qsd9z.jpg"] },
    { day: "Wednesday", title: {"en": "La Dolce Vita", "th": "ลา โดลเช่ วีต้า", "ru": "La Dolce Vita", "zh": "甜蜜生活 La Dolce Vita", "ar": "لا دولتشي فيتا"}, subtitle: {"en": "Every Wednesday / Italian three-course dinner", "th": "ทุกวันพุธ / ดินเนอร์อิตาเลียนสามคอร์ส", "ru": "Каждую среду / Итальянский ужин из трёх блюд", "zh": "每周三 / 意式三道式晚餐", "ar": "كل يوم أربعاء / عشاء إيطالي من ثلاثة أطباق"}, image: BASE + "v1794379169/marisa-menu/rnzlpgiq9fccsjir3vqk.jpg", details: [] },
    { day: "Thursday", title: {"en": "The Night of Cabaret", "th": "คืนแห่งคาบาเรต์", "ru": "Ночь кабаре", "zh": "卡巴莱之夜", "ar": "ليلة الكباريه"}, subtitle: {"en": "Every Thursday / Food & Beverage from 990.-", "th": "ทุกวันพฤหัสบดี / แพ็กเกจอาหารและเครื่องดื่ม เริ่มต้น 990.-", "ru": "Каждый четверг / Наборы еды и напитков от 990.-", "zh": "每周四 / 餐饮套餐 990 泰铢起", "ar": "كل يوم خميس / باقات الطعام والمشروبات ابتداءً من 990 بات"}, image: BASE + "v1794379171/marisa-menu/p7qxdpq47k5cfiwc3jni.jpg", details: [BASE + "v1794379173/marisa-menu/vz5te0yl8bi397nxmjwq.jpg"] },
    { day: "Friday", title: {"en": "Thai Night", "th": "ไทยไนท์", "ru": "Тайский вечер", "zh": "泰式之夜", "ar": "الليلة التايلاندية"}, subtitle: {"en": "Every Friday / From : 6 PM - 10 PM", "th": "ทุกวันศุกร์ / เวลา 18:00 - 22:00 น.", "ru": "Каждую пятницу / С 18:00 до 22:00", "zh": "每周五 / 时间:18:00 - 22:00", "ar": "كل يوم جمعة / من الساعة 6 مساءً حتى 10 مساءً"}, image: BASE + "v1794379175/marisa-menu/hcvm9vrymm5bsrdezmms.jpg", details: [BASE + "v1794379177/marisa-menu/ixxlt5mjn6uwauc5dn30.jpg"] },
    { day: "Saturday", title: {"en": "Churrasco BBQ Buffet", "th": "เชอร์ราสโก้ บาร์บีคิว บุฟเฟต์", "ru": "Шурраско BBQ-буфет", "zh": "巴西烤肉自助餐", "ar": "بوفيه شواء تشوراسكو"}, subtitle: {"en": "Every Saturday / From : 6 PM - 10 PM", "th": "ทุกวันเสาร์ / เวลา 18:00 - 22:00 น.", "ru": "Каждую субботу / С 18:00 до 22:00", "zh": "每周六 / 时间:18:00 - 22:00", "ar": "كل يوم سبت / من الساعة 6 مساءً حتى 10 مساءً"}, image: BASE + "v1794379179/marisa-menu/heg6wrxhtpnym1phr5od.jpg", details: [BASE + "v1794379181/marisa-menu/cujdgsfwlnmluayervj3.jpg"] }
  ],
  drinks: {
    groups: [
      { title: 'Cocktails', items: ['Mojito', 'Daiquiri', 'Caipirinha', 'Caipiroska', 'Mai Tai', 'Pina Colada'] },
      { title: 'Beer', items: ['Leo Beer'] },
      { title: 'Single Drinks', items: ['Gin', 'Vodka', 'Rum', 'Thai Whiskey'] },
      { title: 'Soft Drink', items: ['Coke', 'Coke light', 'Sprite', 'Tonic', 'Ginger ale', 'Soda Water'] },
      { title: 'Concentrated Juices', items: ['Orange juice', 'Pineapple juice'] },
      { title: 'Coffee Hot', items: ['Black Coffee', 'Espresso', 'Americano', 'Cappuccino'] },
      { title: 'Ice Coffee', items: ['Black Coffee', 'Espresso', 'Americano', 'Cappuccino'] },
      { title: 'Hot or Ice Tea', items: ['English Tea'] }
    ],
    hours: [
      { time: '11 am to 9 pm', venue: 'Marisa Restaurant' },
      { time: '11 am to 7 pm', venue: 'Crocodile Pool Bar' }
    ]
  }
};

module.exports = { BOARD };
