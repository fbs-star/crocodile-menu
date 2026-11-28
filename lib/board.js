// Half Board / Full Board / All-Inclusive content (from the Canva menu
// "Half Board & Full Board Food Menu Crocodile 2026"). Static content —
// photos are looked up at render time from published menu items by name
// (`match`), so they follow whatever photo the admin has set for that dish.
// diet flags use the same field names as DIETARY_DEFS (isVegan is the leaf icon,
// shown on this page as "Vegetarian Options Available").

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
  themeNights: [
    { day: 'Monday', title: 'Marisa Phuketian set menu', venue: 'At Marisa Terrace restaurant' },
    { day: 'Tuesday', title: 'Fishermen’s night', note: 'Please select from Size S or Size M only', venue: 'At Marisa Terrace restaurant' },
    { day: 'Wednesday', title: 'Asian Night Buffet', venue: 'At Marisa Terrace restaurant' },
    { day: 'Friday', title: 'The identity of Thai cuisine in the 4 regions', venue: 'At Marisa Terrace restaurant' },
    { day: 'Saturday', title: 'Churrasco BBQ Buffet', venue: 'At Crocodile' }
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
