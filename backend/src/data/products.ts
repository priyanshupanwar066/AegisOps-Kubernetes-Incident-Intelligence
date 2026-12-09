interface DataCategory {
  name: string;
  slug: string;
  description: string;
}

interface DataProduct {
  title: string;
  description: string;
  categorySlug: string;
  brand: string;
  price: number;
  discount: number;
  rating: number;
  reviewsCount: number;
  stock: number;
  images: string[];
  specs: Record<string, string>;
  badges: string[];
  slug: string;
}

// Import product images
import { getProductImages } from './productImages';

const categories: DataCategory[] = [
  { name: 'Grocery', slug: 'grocery', description: 'Everyday staples, grains, pulses and pantry essentials.' },
  { name: 'Fruits & Vegetables', slug: 'fruits-vegetables', description: 'Fresh produce delivered daily.' },
  { name: 'Dairy & Eggs', slug: 'dairy-eggs', description: 'Milk, dairy, eggs and breakfast essentials.' },
  { name: 'Bakery', slug: 'bakery', description: 'Bread, buns and daily bakery favourites.' },
  { name: 'Meat & Seafood', slug: 'meat-seafood', description: 'Fresh proteins and seafood favourites.' },
  { name: 'Snacks', slug: 'snacks', description: 'Crunchy snacks and sweet treats.' },
  { name: 'Beverages', slug: 'beverages', description: 'Tea, coffee, juices and soft drinks.' },
  { name: 'Personal Care', slug: 'personal-care', description: 'Daily care essentials and wellness products.' },
  { name: 'Home & Kitchen', slug: 'home-kitchen', description: 'Kitchen tools and household staples.' },
  { name: 'Baby Care', slug: 'baby-care', description: 'Gentle baby care essentials.' },
];

const productPools: Record<string, string[]> = {
  grocery: [
    'Basmati Rice', 'Toor Dal', 'Moong Dal', 'Sugar', 'Salt', 'Tea', 'Coffee', 'Mustard Oil', 'Sunflower Oil', 'Red Chilli',
    'Turmeric', 'Coriander', 'Cumin', 'Garam Masala', 'Besan', 'Poha', 'Semolina', 'Groundnut', 'Soya Sauce', 'Pasta'
  ],
  'fruits-vegetables': [
    'Banana', 'Apple', 'Orange', 'Tomato', 'Onion', 'Potato', 'Carrot', 'Spinach', 'Cucumber', 'Mushroom',
    'Capsicum', 'Cauliflower', 'Broccoli', 'Lady Finger', 'Lemon', 'Ginger', 'Garlic', 'Peas', 'Cabbage', 'Beans'
  ],
  'dairy-eggs': [
    'Milk', 'Paneer', 'Butter', 'Cheese', 'Eggs', 'Yogurt', 'Curd', 'Ghee', 'Cream', 'Custard',
    'Ricotta', 'Flavoured Yogurt', 'Sour Cream', 'Whipped Butter', 'Skim Milk', 'Fresh Cream', 'Toned Milk', 'Egg Whites', 'Paneer Cubes', 'Cheddar'
  ],
  bakery: [
    'Brown Bread', 'Milk Bread', 'Burger Bun', 'Hot Dog Bun', 'Croissant', 'Donut', 'Cake Slice', 'Sandwich Bread', 'Roti', 'Pita',
    'Sourdough', 'Muffin', 'Cookie Pack', 'Biscuit Box', 'Pav', 'Focaccia', 'Puff Pastry', 'Fruit Loaf', 'Sweet Bun', 'Dinner Roll'
  ],
  'meat-seafood': [
    'Chicken Breast', 'Chicken Thigh', 'Salmon Fillet', 'Prawns', 'Pomfret', 'Surmai', 'Mutton Keema', 'Chicken Sausage', 'Fish Cutlet', 'Turkey Slice',
    'Beef Mince', 'Goat Curry Cut', 'Tuna Steak', 'Crispy Fish', 'Prawn Masala', 'Chicken Kebab', 'Chicken Nuggets', 'Pork Sausage', 'Fish Fingers', 'Beef Steak'
  ],
  snacks: [
    'Potato Chips', 'Nacho Chips', 'Popcorn', 'Trail Mix', 'Peanut Butter', 'Cheese Crackers', 'Pretzels', 'Namkeen', 'Digestives', 'Energy Bar',
    'Granola', 'Rice Crackers', 'Honey Sticks', 'Fruit Bites', 'Chocolate Bite', 'Cashew Mix', 'Makhana', 'Cereal Bar', 'Murukku', 'Biscuits'
  ],
  beverages: [
    'Green Tea', 'Black Tea', 'Coffee Beans', 'Orange Juice', 'Apple Juice', 'Lemon Water', 'Smoothie', 'Sparkling Water', 'Energy Drink', 'Coconut Water',
    'Cold Coffee', 'Masala Chai', 'Iced Tea', 'Mango Juice', 'Detox Water', 'Rose Milk', 'Soy Milk', 'Milk Shake', 'Fruit Soda', 'Tonic Water'
  ],
  'personal-care': [
    'Shampoo', 'Conditioner', 'Body Wash', 'Soap', 'Toothpaste', 'Toothbrush', 'Hand Wash', 'Face Wash', 'Moisturiser', 'Deodorant',
    'Hair Oil', 'Face Cream', 'Shaving Foam', 'Hand Cream', 'Nail Polish', 'Perfume', 'Lotion', 'Sunscreen', 'Sanitizer', 'Tissues'
  ],
  'home-kitchen': [
    'Dinner Plate', 'Cutlery Set', 'Storage Box', 'Mug', 'Spoon Set', 'Trash Bag', 'Dish Cloth', 'Kitchen Towel', 'Tea Mug', 'Air Freshener',
    'Cleaning Spray', 'Laundry Powder', 'Floor Mop', 'Broom', 'Vegetable Cutter', 'Mixing Bowl', 'Water Bottle', 'Food Wrap', 'Sponge Pack', 'Detergent'
  ],
  'baby-care': [
    'Diapers', 'Baby Wipes', 'Baby Lotion', 'Baby Shampoo', 'Feeding Bottle', 'Baby Powder', 'Cotton Buds', 'Bath Tub', 'Nipple Shield', 'Feeding Spoon',
    'Baby Cream', 'Bibs', 'Wash Cloth', 'Baby Food', 'Teether', 'Soother', 'Baby Oil', 'Rattle Toy', 'Socks', 'Sleep Suit'
  ],
};

const brands = ['FreshCart', 'NatureNest', 'DailyGood', 'GreenLeaf', 'PureMart', 'CartByte', 'HappyHarvest', 'PureLine', 'EcoNest', 'Vitality', 'SwiftBox', 'BrightDay'];
const units = ['500g', '1kg', '250g', '750g', '1L', '2L', '200ml', '400g', '300g', '600ml'];
const badgesPool = ['Fresh', 'Popular', 'New', 'Best Seller', 'Value Pack'];

const formatSlug = (value: string, suffix: number) =>
  `${value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}-${suffix}`;

const products: DataProduct[] = [];

categories.forEach((category, categoryIndex) => {
  const pool = productPools[category.slug] || ['Essential'];
  for (let index = 0; index < 50; index += 1) {
    const baseTitle = pool[index % pool.length];
    const unit = units[(index + categoryIndex) % units.length];
    const title = `${baseTitle} ${unit}`;
    const brand = brands[(categoryIndex + index) % brands.length];
    const price = Math.round((Math.random() * 1200 + 40) * 100) / 100;
    const discount = [0, 5, 10, 12, 15, 20][index % 6];
    const rating = Math.round((3.7 + (index % 10) * 0.1) * 10) / 10;
    const reviewsCount = 120 + index * 3 + categoryIndex * 17;
    const stock = 20 + (index % 31);
    const label = `${baseTitle} ${unit}`;
    // Use real product images instead of SVG
    const images = getProductImages(category.slug, index);
    const badge = badgesPool[index % badgesPool.length];

    products.push({
      title: label,
      description: `${brand} ${label} crafted for dependable daily use. Fresh, reliable and simple to shop for every household need.`,
      categorySlug: category.slug,
      brand,
      price,
      discount,
      rating,
      reviewsCount,
      stock,
      images,
      specs: {
        Category: category.name,
        Pack: unit,
        Origin: 'India',
        Shelf: `${6 + (index % 8)} months`,
      },
      badges: [badge],
      slug: formatSlug(label, products.length + 1),
    });
  }
});

export { categories, products };
