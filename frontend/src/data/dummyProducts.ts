export const categories = [
  { _id: 'c1', name: 'Grocery', slug: 'grocery' },
  { _id: 'c2', name: 'Fruits & Vegetables', slug: 'fruits-vegetables' },
  { _id: 'c3', name: 'Dairy & Eggs', slug: 'dairy-eggs' },
  { _id: 'c4', name: 'Bakery', slug: 'bakery' },
  { _id: 'c5', name: 'Meat & Seafood', slug: 'meat-seafood' },
  { _id: 'c6', name: 'Snacks', slug: 'snacks' },
  { _id: 'c7', name: 'Beverages', slug: 'beverages' },
  { _id: 'c8', name: 'Personal Care', slug: 'personal-care' },
  { _id: 'c9', name: 'Home & Kitchen', slug: 'home-kitchen' },
  { _id: 'c10', name: 'Baby Care', slug: 'baby-care' },
];

const brands = ['FreshCart', 'NatureNest', 'DailyGood', 'GreenLeaf', 'PureMart', 'CartByte', 'HappyHarvest', 'SwiftBox'];
const badgesPool = ['Best Seller', 'Fresh', 'Organic', 'New', 'Top Rated'];

const productPools: Record<string, string[]> = {
  grocery: ['Basmati Rice', 'Toor Dal', 'Moong Dal', 'Sugar', 'Salt', 'Tea', 'Coffee', 'Mustard Oil', 'Sunflower Oil', 'Red Chilli', 'Turmeric', 'Besan', 'Poha', 'Semolina', 'Pasta'],
  'fruits-vegetables': ['Banana', 'Apple', 'Orange', 'Tomato', 'Onion', 'Potato', 'Carrot', 'Spinach', 'Cucumber', 'Capsicum', 'Broccoli', 'Lemon', 'Ginger', 'Garlic', 'Peas'],
  'dairy-eggs': ['Milk', 'Paneer', 'Butter', 'Cheese', 'Eggs', 'Yogurt', 'Curd', 'Ghee', 'Cream', 'Custard'],
  bakery: ['Brown Bread', 'Milk Bread', 'Burger Bun', 'Croissant', 'Donut', 'Cake Slice', 'Sandwich Bread', 'Roti', 'Pita', 'Muffin'],
  'meat-seafood': ['Chicken Breast', 'Chicken Thigh', 'Salmon Fillet', 'Prawns', 'Pomfret', 'Surmai', 'Mutton Keema', 'Fish Cutlet', 'Beef Steak', 'Chicken Sausage'],
  snacks: ['Potato Chips', 'Nacho Chips', 'Popcorn', 'Trail Mix', 'Peanut Butter', 'Pretzels', 'Namkeen', 'Energy Bar', 'Granola', 'Biscuits'],
  beverages: ['Green Tea', 'Black Tea', 'Coffee Beans', 'Orange Juice', 'Apple Juice', 'Sparkling Water', 'Energy Drink', 'Coconut Water', 'Milk Shake', 'Smoothie'],
  'personal-care': ['Shampoo', 'Conditioner', 'Body Wash', 'Soap', 'Toothpaste', 'Toothbrush', 'Hand Wash', 'Face Wash', 'Moisturiser', 'Deodorant'],
  'home-kitchen': ['Dinner Plate', 'Cutlery Set', 'Storage Box', 'Mug', 'Spoon Set', 'Trash Bag', 'Kitchen Towel', 'Food Wrap', 'Water Bottle', 'Detergent'],
  'baby-care': ['Diapers', 'Baby Wipes', 'Baby Lotion', 'Baby Shampoo', 'Feeding Bottle', 'Baby Powder', 'Cotton Buds', 'Baby Cream', 'Bath Tub', 'Teether'],
};

const units = ['500g', '1kg', '250g', '750g', '1L', '2L', '200ml', '400g', '300g', '600ml'];

const escapeSvgText = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const makeImage = (title: string, categorySlug: string, brand: string, index: number) => {
  const palette: Record<string, { bg: string; accent: string; secondary: string }> = {
    grocery: { bg: '#f0fff4', accent: '#10b981', secondary: '#34d399' },
    'fruits-vegetables': { bg: '#fff7ed', accent: '#f97316', secondary: '#fb923c' },
    'dairy-eggs': { bg: '#eff6ff', accent: '#2563eb', secondary: '#60a5fa' },
    bakery: { bg: '#fffbeb', accent: '#d97706', secondary: '#fbbf24' },
    'meat-seafood': { bg: '#fef2f2', accent: '#dc2626', secondary: '#f87171' },
    snacks: { bg: '#fdf2f8', accent: '#db2777', secondary: '#f472b6' },
    beverages: { bg: '#ecfeff', accent: '#0891b2', secondary: '#22d3ee' },
    'personal-care': { bg: '#f5f3ff', accent: '#7c3aed', secondary: '#a78bfa' },
    'home-kitchen': { bg: '#fefce8', accent: '#ca8a04', secondary: '#facc15' },
    'baby-care': { bg: '#fff1f2', accent: '#e11d48', secondary: '#fda4af' },
  };

  const theme = palette[categorySlug] || palette.grocery;
  const label = title.length > 32 ? `${title.slice(0, 29)}…` : title;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
      <rect width="800" height="800" rx="48" fill="${theme.bg}" />
      <rect x="80" y="90" width="640" height="620" rx="40" fill="white" stroke="${theme.accent}" stroke-width="8" />
      <circle cx="250" cy="270" r="110" fill="${theme.secondary}" opacity="0.22" />
      <circle cx="540" cy="270" r="130" fill="${theme.accent}" opacity="0.16" />
      <rect x="170" y="470" width="460" height="92" rx="20" fill="${theme.secondary}" opacity="0.16" />
      <text x="400" y="320" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="44" font-weight="700" fill="${theme.accent}">${escapeSvgText(label)}</text>
      <text x="400" y="390" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="26" fill="#334155">${escapeSvgText(brand)}</text>
      <text x="400" y="610" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="30" fill="${theme.accent}">Cartix • ${index + 1}</text>
    </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const products = Array.from({ length: 500 }).map((_, i) => {
  const category = categories[i % categories.length];
  const pool = productPools[category.slug] || ['Essential'];
  const baseTitle = pool[i % pool.length];
  const unit = units[(i + category.slug.length) % units.length];
  const title = `${baseTitle} ${unit}`;
  const brand = brands[i % brands.length];
  const price = Math.round((Math.random() * 1200 + 40) * 100) / 100;
  const discount = [0, 5, 10, 12, 15, 20][i % 6];
  const rating = Math.round((3.7 + (i % 10) * 0.1) * 10) / 10;
  const badge = badgesPool[i % badgesPool.length];
  return {
    _id: `p${i + 1}`,
    title,
    description: `${brand} ${title} crafted for dependable daily use. Fresh, reliable and simple to shop for your home or family.`,
    brand,
    price,
    discount,
    rating,
    images: [makeImage(title, category.slug, brand, i)],
    badges: [badge],
    category: { _id: category._id, name: category.name, slug: category.slug },
    stock: 20 + (i % 31),
  };
});

export default { categories, products };
