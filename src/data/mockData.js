export const PRODUCTS = [
  {
    id: 'hibiscus-lip-butter',
    name: 'Hibiscus Lip Butter',
    price: 4500,
    category: 'Lip care',
    badge: 'Bestseller',
    size: '15g jar',
    image: 'images/hibiscus-lip-butter.jpg',
    tagline: 'Plush berry shine with zero stickiness.',
    description:
      'Whipped with raw shea butter and cold-infused hibiscus petals. Melts right onto dry lips for a juicy berry-pink sheen that lasts all day.',
    ingredients: ['Unrefined Shea Butter', 'Hibiscus Extract', 'Sweet Almond Oil', 'Vitamin E'],
    howToUse: 'Swipe a generous layer morning and night, or tap over lip liner for instant glass-lip gloss.',
    accentColor: '#FF3E8A',
  },
  {
    id: 'shea-tint-balm',
    name: 'Shea Tint Balm',
    price: 5000,
    category: 'Lip care',
    badge: 'Fan fave',
    size: '4.5g tube',
    image: 'images/shea-tint-balm.jpg',
    tagline: 'One-swipe rosy tint that feeds your lips.',
    description:
      'Pocket-friendly moisture in a rich hibiscus-plum tint made to flatter melanin skin tones. Softens cracked lips fast while giving that effortless "I woke up like this" glow.',
    ingredients: ['Golden Shea Butter', 'Beeswax', 'Rosehip Oil', 'Mineral Lip Tint'],
    howToUse: 'Glide once for a soft wash of colour, or layer twice for bold weekend energy.',
    accentColor: '#F7C948',
  },
  {
    id: 'sugar-zobo-body-scrub',
    name: 'Sugar & Zobo Body Scrub',
    price: 8500,
    category: 'Skin scrubs',
    badge: 'Glow maker',
    size: '250g jar',
    image: 'images/sugar-zobo-scrub.jpg',
    tagline: 'Buffs away dull skin, leaves you baby-soft.',
    description:
      'Fine cane sugar crystals blended with sun-dried hibiscus petals and nourishing plant oils. Gently sweeps off dead skin without scratching, leaving a sweet tropical scent and silky glow.',
    ingredients: ['Fine Cane Sugar', 'Crushed Hibiscus Petals', 'Whipped Shea Oil', 'Coconut Oil'],
    howToUse: 'Massage onto damp skin in slow circles 2–3 times a week, rinse warm, and glow.',
    accentColor: '#8E1045',
  },
  {
    id: 'coffee-kola-scrub',
    name: 'Coffee Kola Scrub',
    price: 9000,
    category: 'Skin scrubs',
    badge: 'Small batch',
    size: '250g jar',
    image: 'images/coffee-kola-scrub.jpg',
    tagline: 'Wake-up polish for smooth, even-toned skin.',
    description:
      'Roasted coffee grounds meet antioxidant-rich kola nut extract and shea oil. Perks up tired skin, smooths rough patches on knees and elbows, and leaves zero greasy residue.',
    ingredients: ['Roasted Coffee Grounds', 'Kola Nut Extract', 'Shea Olein', 'Brown Sugar'],
    howToUse: 'Rub onto wet skin focusing on elbows, shoulders, and legs. Wait two minutes, then rinse.',
    accentColor: '#7C0D3C',
  },
];

export const TRUST_BENEFITS = [
  {
    id: 'delivery',
    title: 'Fast delivery',
    subtext: 'Same-day dispatch for orders placed before 1 PM.',
  },
  {
    id: 'cod',
    title: 'Pay on delivery',
    subtext: 'Pay via transfer or cash when your rider pulls up.',
  },
  {
    id: 'free-shipping',
    title: 'Free shipping over ₦25,000',
    subtext: 'Bundle your lip care and scrub favourites to unlock free dispatch.',
  },
];

export const WEEKLY_METRICS = {
  weeklySales: 486500,
  salesDelta: '+18% vs last week',
  ordersCount: 42,
  ordersDelta: '9 pending dispatch',
  avgOrderValue: 11583,
  topMix: 'Lip care (58%) • Skin scrubs (42%)',
};

export const RECENT_ORDERS = [
  {
    id: 'ZG-1048',
    customer: 'Tolu Adeyemi',
    channel: 'WhatsApp order',
    items: 'Hibiscus Lip Butter ×2, Sugar & Zobo Scrub ×1',
    total: 17500,
    status: 'Pending',
    time: 'Today, 11:20 AM',
  },
  {
    id: 'ZG-1047',
    customer: 'Amaka Okafor',
    channel: 'WhatsApp order',
    items: 'Coffee Kola Scrub ×2, Shea Tint Balm ×2',
    total: 28000,
    status: 'Paid',
    time: 'Today, 9:45 AM',
  },
  {
    id: 'ZG-1046',
    customer: 'Zainab Bello',
    channel: 'WhatsApp order',
    items: 'Hibiscus Lip Butter ×1, Shea Tint Balm ×1',
    total: 9500,
    status: 'Shipped',
    time: 'Yesterday, 4:15 PM',
  },
  {
    id: 'ZG-1045',
    customer: 'Chisom Eze',
    channel: 'WhatsApp order',
    items: 'Sugar & Zobo Body Scrub ×2, Coffee Kola Scrub ×1',
    total: 26000,
    status: 'Delivered',
    time: 'Yesterday, 1:05 PM',
  },
  {
    id: 'ZG-1044',
    customer: 'Damilola Balogun',
    channel: 'WhatsApp order',
    items: 'Shea Tint Balm ×3',
    total: 15000,
    status: 'Delivered',
    time: '2 days ago',
  },
  {
    id: 'ZG-1043',
    customer: 'Kemi Ogunleye',
    channel: 'WhatsApp order',
    items: 'Hibiscus Lip Butter ×2, Coffee Kola Scrub ×1',
    total: 18000,
    status: 'Shipped',
    time: '2 days ago',
  },
];

export const STOCK_ITEMS = [
  {
    id: 'hibiscus-lip-butter',
    name: 'Hibiscus Lip Butter',
    sku: 'ZG-LIP-01',
    category: 'Lip care',
    remaining: 6,
    capacity: 40,
    lowThreshold: 10,
    price: 4500,
  },
  {
    id: 'shea-tint-balm',
    name: 'Shea Tint Balm',
    sku: 'ZG-LIP-02',
    category: 'Lip care',
    remaining: 29,
    capacity: 45,
    lowThreshold: 10,
    price: 5000,
  },
  {
    id: 'sugar-zobo-body-scrub',
    name: 'Sugar & Zobo Body Scrub',
    sku: 'ZG-SCR-01',
    category: 'Skin scrubs',
    remaining: 18,
    capacity: 30,
    lowThreshold: 10,
    price: 8500,
  },
  {
    id: 'coffee-kola-scrub',
    name: 'Coffee Kola Scrub',
    sku: 'ZG-SCR-02',
    category: 'Skin scrubs',
    remaining: 4,
    capacity: 30,
    lowThreshold: 10,
    price: 9000,
  },
];

export const WHATSAPP_NUMBER = '2348009874456';

export function buildWhatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatNaira(amount) {
  return `₦${Number(amount).toLocaleString('en-NG')}`;
}
