/**
 * EVERYTHING EDITABLE LIVES HERE.
 * Lines marked  // EDIT  are placeholders — nothing here is a claim about the
 * restaurant until you fill it in. Empty strings are handled gracefully
 * (the related button/section adapts or hides itself).
 */
import type { PhotoKey } from './lib/images';

export const restaurant = {
  name: 'Lucky',
  full: 'Lucky Restaurant',
  cuisine: 'Biryani House', // EDIT
  tagline: 'Biryani worth the wait.', // EDIT
  closing: 'Come hungry. Leave lucky.', // EDIT
};

export const contact = {
  phone: '', // EDIT  e.g. '+91 98xxxxxx12'
  whatsapp: '', // EDIT  digits with country code, e.g. '9198xxxxxx12'
  email: '', // EDIT
  address: '', // EDIT  full street address (also enables the embedded map)
  city: '', // EDIT
  hours: [{ days: 'Every day', time: '' }], // EDIT  e.g. { days: 'Mon–Sun', time: '12:00 – 23:00' }
  instagram: '', // EDIT
};

export const reservation = {
  /**
   * HOW BOOKINGS ARE DELIVERED (checked in this order):
   * 1) endpoint — a form backend that accepts JSON POST (Formspree, Web3Forms, your API…)
   * 2) contact.whatsapp — opens WhatsApp with the request pre-filled
   * 3) otherwise the form tells the guest booking isn't connected yet (never fakes a confirmation).
   */
  endpoint: '', // EDIT  e.g. 'https://formspree.io/f/xxxxxxx'
  slots: ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'], // EDIT
  maxGuests: 12,
};

export const story = {
  eyebrow: 'Our story',
  statement:
    'Biryani is patience made edible — long-grain rice, slow-built masala and a sealed pot that keeps every aroma where it belongs.', // EDIT
  pillars: [
    { n: '01', t: 'The rice', d: 'Fragrant long-grain, parboiled to the exact moment before it’s done.' },
    { n: '02', t: 'The masala', d: 'Spices bloomed in layers, so every spoonful has a beginning, middle and end.' },
    { n: '03', t: 'The dum', d: 'Sealed and steamed low and slow — the quiet step that makes biryani, biryani.' },
  ], // EDIT
};

export type Dish = { id: string; name: string; desc: string; photo: PhotoKey; veg: boolean; tag: string; word: string; color: string; price?: string };

export const signature: Dish[] = [
  { id: 'chicken', name: 'Chicken Dum Biryani', desc: 'Marinated chicken layered with saffron rice and sealed to steam in its own aroma.', photo: 'chicken', word: 'CHICKEN', color: '#8a4a06', veg: false, tag: 'Signature' },
  { id: 'mutton', name: 'Mutton Dum Biryani', desc: 'Slow-cooked mutton, deep masala, tender to the bone.', photo: 'mutton', word: 'MUTTON', color: '#6e140f', veg: false, tag: 'House favourite' },
  { id: 'veg', name: 'Vegetable Biryani', desc: 'Garden vegetables and whole spices, layered the same patient way.', photo: 'veg', word: 'GARDEN', color: '#0f3b2a', veg: true, tag: 'Vegetarian' },
  { id: 'salan', name: 'Mirchi ka Salan', desc: 'Tangy peanut-sesame chilli curry — biryani’s classic partner.', photo: 'salan', word: 'SALAN', color: '#14182e', veg: true, tag: 'Side' },
  { id: 'jamun', name: 'Gulab Jamun', desc: 'Soft, warm dumplings in syrup to close the meal.', photo: 'dessert', word: 'JAMUN', color: '#4a1030', veg: true, tag: 'Dessert' },
]; // EDIT — SAMPLE DISHES: replace with what you actually serve (add price: '₹…' to show prices)

export type MenuItem = { name: string; desc: string; veg: boolean; price: number; photo?: PhotoKey; tag?: 'popular' | 'chef' };
export const menu: { id: string; label: string; items: MenuItem[] }[] = [
  { id: 'biryani', label: 'Biryani', items: [
    { name: 'Chicken Dum Biryani', price: 279, desc: 'Saffron rice, marinated chicken, sealed dum.', veg: false, photo: 'chicken', tag: 'popular' },
    { name: 'Mutton Dum Biryani', price: 379, desc: 'Slow-cooked mutton in deep masala.', veg: false, photo: 'mutton', tag: 'chef' },
    { name: 'Special Chicken Biryani', price: 329, desc: 'A richer pot with extra masala and fried onion.', veg: false, photo: 'whiteplate', tag: 'chef' },
    { name: 'Boneless Chicken Biryani', price: 319, desc: 'Tender boneless pieces through spiced rice.', veg: false, photo: 'bowl' },
    { name: 'Prawn Biryani', price: 399, desc: 'Juicy prawns layered with fragrant rice.', veg: false },
    { name: 'Egg Biryani', price: 219, desc: 'Boiled eggs folded through spiced rice.', veg: false, photo: 'egg' },
    { name: 'Veg Biryani', price: 199, desc: 'Seasonal vegetables, whole spices.', veg: true, photo: 'veg' },
    { name: 'Paneer Biryani', price: 249, desc: 'Grilled paneer in fragrant rice.', veg: true },
  ]},
  { id: 'starters', label: 'Starters', items: [
    { name: 'Chicken 65', price: 249, desc: 'Crisp, spicy, curry-leaf tossed.', veg: false, photo: 'chicken65', tag: 'popular' },
    { name: 'Chicken Lollipop', price: 279, desc: 'Crunchy drumettes with a fiery glaze.', veg: false },
    { name: 'Chicken Manchurian', price: 269, desc: 'Fried chicken in a garlic-soy sauce.', veg: false },
    { name: 'Paneer 65', price: 239, desc: 'Paneer cubes fried with curry leaves and chilli.', veg: true },
    { name: 'Gobi 65', price: 199, desc: 'Crisp cauliflower in a spiced batter.', veg: true },
    { name: 'Crispy Corn', price: 189, desc: 'Golden corn with pepper and onion.', veg: true },
    { name: 'Veg Manchurian', price: 209, desc: 'Vegetable dumplings in a garlic-soy sauce.', veg: true },
  ]},
  { id: 'main', label: 'Main Course', items: [
    { name: 'Butter Chicken', price: 329, desc: 'Chicken in a creamy tomato-butter gravy.', veg: false, tag: 'popular' },
    { name: 'Chicken Curry', price: 279, desc: 'Home-style chicken in onion-tomato masala.', veg: false },
    { name: 'Mutton Curry', price: 369, desc: 'Slow-simmered mutton in a robust gravy.', veg: false },
    { name: 'Kadai Chicken', price: 309, desc: 'Chicken tossed with peppers and pounded spices.', veg: false },
    { name: 'Paneer Butter Masala', price: 269, desc: 'Paneer in a silky tomato-cashew gravy.', veg: true },
    { name: 'Dal Tadka', price: 179, desc: 'Yellow lentils tempered with cumin and garlic.', veg: true },
    { name: 'Mixed Veg Curry', price: 209, desc: 'Garden vegetables in a spiced gravy.', veg: true },
  ]},
  { id: 'tandoor', label: 'Tandoori & Kebabs', items: [
    { name: 'Chicken Tikka', price: 289, desc: 'Char-grilled in yoghurt and spice.', veg: false, photo: 'chickenTikka', tag: 'popular' },
    { name: 'Tandoori Chicken', price: 349, desc: 'Half bird, roasted in the clay oven.', veg: false },
    { name: 'Malai Tikka', price: 309, desc: 'Mild, creamy, cardamom-scented chicken.', veg: false },
    { name: 'Seekh Kebab', price: 299, desc: 'Minced meat skewers off the coals.', veg: false },
    { name: 'Paneer Tikka', price: 259, desc: 'Smoky grilled paneer and peppers.', veg: true, photo: 'paneer' },
  ]},
  { id: 'breads', label: 'Breads', items: [
    { name: 'Butter Naan', price: 55, desc: 'Soft tandoor bread brushed with butter.', veg: true },
    { name: 'Garlic Naan', price: 65, desc: 'Topped with garlic and coriander.', veg: true },
    { name: 'Plain Naan', price: 45, desc: 'Light and fluffy, straight from the tandoor.', veg: true },
    { name: 'Tandoori Roti', price: 30, desc: 'Whole-wheat bread baked in the clay oven.', veg: true },
    { name: 'Rumali Roti', price: 35, desc: 'Thin, soft, handkerchief-style.', veg: true },
    { name: 'Paratha', price: 45, desc: 'Layered flatbread, crisp on the edges.', veg: true },
  ]},
  { id: 'rice', label: 'Rice & Noodles', items: [
    { name: 'Jeera Rice', price: 149, desc: 'Basmati tempered with cumin.', veg: true },
    { name: 'Fried Rice', price: 169, desc: 'Wok-tossed rice, lightly seasoned.', veg: true },
    { name: 'Chicken Fried Rice', price: 229, desc: 'Wok-tossed rice with chicken.', veg: false },
    { name: 'Veg Fried Rice', price: 179, desc: 'Wok-tossed rice with crunchy vegetables.', veg: true },
    { name: 'Chicken Noodles', price: 229, desc: 'Stir-fried noodles with chicken.', veg: false },
    { name: 'Veg Noodles', price: 179, desc: 'Stir-fried noodles with vegetables.', veg: true },
  ]},
  { id: 'sides', label: 'Sides', items: [
    { name: 'Mirchi ka Salan', price: 99, desc: 'Tangy peanut-sesame chilli curry.', veg: true, photo: 'salan' },
    { name: 'Raita', price: 49, desc: 'Cool yoghurt with onion and cucumber.', veg: true },
    { name: 'Onion & Lemon Salad', price: 39, desc: 'Sharp, fresh, essential.', veg: true },
  ]},
  { id: 'desserts', label: 'Desserts', items: [
    { name: 'Double Ka Meetha', price: 129, desc: 'Warm bread pudding, saffron and nuts.', veg: true, tag: 'chef' },
    { name: 'Qubani Ka Meetha', price: 139, desc: 'Apricot dessert with cream.', veg: true },
    { name: 'Gulab Jamun', price: 99, desc: 'Warm, syrup-soaked dumplings.', veg: true, photo: 'dessert', tag: 'popular' },
    { name: 'Carrot Halwa', price: 129, desc: 'Slow-cooked carrot with cashews.', veg: true, photo: 'halwa' },
    { name: 'Apricot Delight', price: 159, desc: 'Layers of apricot, cream and sponge.', veg: true },
    { name: 'Ice Cream', price: 89, desc: 'Ask for today\'s flavours.', veg: true },
  ]},
  { id: 'drinks', label: 'Beverages', items: [
    { name: 'Sweet Lassi', price: 89, desc: 'Thick, chilled, lightly sweet.', veg: true },
    { name: 'Mango Lassi', price: 119, desc: 'Mango and yoghurt, blended thick.', veg: true },
    { name: 'Buttermilk', price: 49, desc: 'Salted, spiced and cooling.', veg: true },
    { name: 'Fresh Lime Soda', price: 79, desc: 'Sweet, salted or mixed.', veg: true },
    { name: 'Masala Soda', price: 69, desc: 'Lime, spice, fizz.', veg: true },
    { name: 'Soft Drinks', price: 50, desc: 'Chilled, assorted.', veg: true },
  ]},
]; // EDIT — SAMPLE PRICES AND LABELS: set your real prices (in ₹) and which dishes are popular / chef’s special

export const ordering = {
  /** Orders go to `endpoint` (JSON POST) if set, otherwise to contact.whatsapp. */
  endpoint: '', // EDIT
};

export const experience = [
  { t: 'Family tables', d: 'Big plates, shared pots and room for everyone.' },
  { t: 'Special occasions', d: 'Birthdays, reunions and good news deserve good biryani.' },
  { t: 'Takeaway & catering', d: 'Pots sealed to travel — ask us about group orders.' },
]; // EDIT

/**
 * Offers & promotions. No discounts or prices are claimed here — add your real ones.
 * Each button opens WhatsApp once contact.whatsapp is filled in, otherwise it goes to the booking form.
 */
export const offers: { kicker: string; title: string; text: string; cta: string; photo: PhotoKey }[] = [
  { kicker: 'For the table', title: 'The family pot', text: 'One sealed pot, opened at your table and shared.', cta: 'Ask about family pots', photo: 'spread' },
  { kicker: 'For your event', title: 'Catering orders', text: 'Tell us the date and the head count. We will talk you through the rest.', cta: 'Plan a catering order', photo: 'serving' },
  { kicker: 'For after', title: 'Finish sweet', text: 'Gulab jamun or carrot halwa to close the meal.', cta: 'Ask about desserts', photo: 'halwa' },
]; // EDIT

/** Genuine customer reviews only. While empty, the Reviews section stays hidden. */
export const reviews: { quote: string; name: string; source?: string; rating?: number }[] = [];

export const nav = [
  { id: 'story', label: 'Story' },
  { id: 'dishes', label: 'Dishes' },
  { id: 'menu', label: 'Menu' },
  { id: 'offers', label: 'Offers' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'experience', label: 'Experience' },
  { id: 'reserve', label: 'Reserve' },
];
