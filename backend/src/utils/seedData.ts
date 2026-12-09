
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB from '../config/db';
import User from '../models/User';
import Category from '../models/Category';
import Product from '../models/Product';
import Coupon from '../models/Coupon';
import Notification from '../models/Notification';
import { categories, products } from '../data/products';

dotenv.config();

const seed = async () => {
  try {
    await connectDB();
    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Product.deleteMany({}),
      Coupon.deleteMany({}),
      Notification.deleteMany({}),
    ]);

    const admin = await User.create({
      firstName: 'Alex',
      lastName: 'Reynolds',
      email: 'admin@cartix.com',
      password: await bcrypt.hash('Admin123!', 10),
      role: 'admin',
      addresses: [{ label: 'Headquarters', address: '123 Commerce Lane, Platform City' }],
    });

    const customer = await User.create({
      firstName: 'Maya',
      lastName: 'Sharma',
      email: 'customer@cartix.com',
      password: await bcrypt.hash('Customer123!', 10),
      addresses: [{ label: 'Home', address: '558 Maple Street, New City' }],
    });

    const categoryDocs = await Category.insertMany(categories.map((category) => ({ ...category })));

    const categoryMap = categoryDocs.reduce((acc, category) => {
      acc[category.slug] = category._id;
      return acc;
    }, {} as Record<string, any>);

    const productDocs = products.map((product) => ({
      ...product,
      category: categoryMap[product.categorySlug] || categoryMap[product.slug.split('-')[0]],
    }));

    for (const item of productDocs) {
      const categorySlug = item.slug.split('-')[0];
      if (!item.category) {
        item.category = categoryMap[categorySlug] || categoryDocs[0]._id;
      }
    }

    await Product.insertMany(productDocs);

    await Coupon.create({
      code: 'SAVE15',
      discount: 15,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
      active: true,
    });

    await Notification.insertMany([
      { user: customer._id, title: 'Welcome to Cartix!', message: 'Your premium shopping experience starts now.', read: false },
      { user: customer._id, title: 'New arrival alert', message: 'Check out our latest premium electronics collection', read: false },
    ]);

    console.log('Seed data inserted successfully');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed', error);
    process.exit(1);
  }
};

seed();
