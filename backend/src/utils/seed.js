import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Collection from '../models/Collection.js';
import Product from '../models/Product.js';
import FAQ from '../models/FAQ.js';
import Settings from '../models/Settings.js';
import Coupon from '../models/Coupon.js';
import { slugify } from './helpers.js';
import { CATEGORIES, COLLECTIONS } from '../../../shared/constants/brand.js';

dotenv.config();

const seed = async () => {
  await connectDB();

  await Promise.all([
    User.deleteMany(), Category.deleteMany(), Collection.deleteMany(),
    Product.deleteMany(), FAQ.deleteMany(), Settings.deleteMany(), Coupon.deleteMany(),
  ]);

  const admin = await User.create({
    firstName: 'Admin',
    lastName: 'BohoBlock',
    email: 'admin@bohoblockprinted.com',
    password: 'Admin@123',
    role: 'admin',
    isEmailVerified: true,
  });
  console.log('Admin created:', admin.email);

  const categories = [];
  for (const [name, subs] of Object.entries(CATEGORIES)) {
    const cat = await Category.create({
      name,
      slug: slugify(name),
      subcategories: subs.map((s) => ({ name: s, slug: slugify(s) })),
    });
    categories.push(cat);
  }

  const collections = [];
  for (let i = 0; i < COLLECTIONS.length; i++) {
    const col = await Collection.create({
      name: COLLECTIONS[i],
      slug: slugify(COLLECTIONS[i]),
      description: `Explore our exquisite ${COLLECTIONS[i]} — handcrafted with soul.`,
      isFeatured: i < 4,
      order: i,
    });
    collections.push(col);
  }

  const sampleProducts = [
    { title: 'Jaipur Sunset Kaftan', price: 3499, compareAtPrice: 4499, subcategory: 'Kaftans', cat: 0, col: 3, featured: true, bestseller: true },
    { title: 'Earth Tone Maxi Dress', price: 4299, compareAtPrice: 5299, subcategory: 'Maxi Dresses', cat: 0, col: 4, new: true, trending: true },
    { title: 'Boho Block Print Duvet Cover', price: 5999, compareAtPrice: 7499, subcategory: 'Duvet Covers', cat: 1, col: 2, featured: true },
    { title: 'Resort Wear Beach Cover Up', price: 2799, compareAtPrice: 3499, subcategory: 'Beach Cover Ups', cat: 0, col: 1, trending: true },
    { title: 'Hand Block Print Tote Bag', price: 1899, compareAtPrice: 2499, subcategory: 'Tote Bags', cat: 2, col: 5, bestseller: true },
    { title: 'Quilted Cotton Jacket', price: 5499, compareAtPrice: 6999, subcategory: 'Quilted Jackets', cat: 3, col: 6, new: true },
    { title: 'Artisan Pillow Cover Set', price: 2199, compareAtPrice: 2799, subcategory: 'Pillow Covers', cat: 1, col: 5, featured: true },
    { title: 'Cotton Co-ord Set', price: 3899, compareAtPrice: 4899, subcategory: 'Co-ord Sets', cat: 0, col: 0, trending: true },
    { title: 'Vintage Block Print Robe', price: 4599, compareAtPrice: 5599, subcategory: 'Robes', cat: 0, col: 6, bestseller: true },
    { title: 'Kimono Block Print Jacket', price: 4999, compareAtPrice: 6299, subcategory: 'Kimono Jackets', cat: 3, col: 3, new: true },
    { title: 'Handwoven Table Runner', price: 1599, compareAtPrice: 1999, subcategory: 'Table Runners', cat: 1, col: 2, featured: true },
    { title: 'Bohemian Sarong Wrap', price: 1299, compareAtPrice: 1699, subcategory: 'Sarongs', cat: 2, col: 1, trending: true },
  ];

  const colors = [
    { name: 'Terracotta', hex: '#C97B63' },
    { name: 'Sand', hex: '#D8C3A5' },
    { name: 'Olive', hex: '#A86A3D' },
    { name: 'Indigo', hex: '#3D4F6F' },
  ];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  for (let i = 0; i < sampleProducts.length; i++) {
    const p = sampleProducts[i];
    await Product.create({
      title: p.title,
      slug: slugify(p.title),
      sku: `BBP-${String(i + 1).padStart(4, '0')}`,
      shortDescription: `Luxurious hand block printed ${p.subcategory.toLowerCase()} crafted with premium cotton.`,
      description: `Each piece is meticulously handcrafted by skilled artisans in Jaipur, India. Our ${p.title} features traditional block printing techniques passed down through generations, creating unique patterns that tell a story of heritage and craftsmanship.`,
      price: p.price,
      compareAtPrice: p.compareAtPrice,
      discount: Math.round(((p.compareAtPrice - p.price) / p.compareAtPrice) * 100),
      category: categories[p.cat]._id,
      subcategory: p.subcategory,
      collection: collections[p.col]._id,
      images: [{ url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80', alt: p.title }],
      colors,
      sizes: p.cat === 1 ? ['One Size'] : sizes,
      stock: Math.floor(Math.random() * 50) + 10,
      isFeatured: p.featured || false,
      isBestSeller: p.bestseller || false,
      isNewArrival: p.new || false,
      isTrending: p.trending || false,
      rating: 4 + Math.random(),
      reviewCount: Math.floor(Math.random() * 50) + 5,
      soldCount: Math.floor(Math.random() * 200),
      tags: ['boho', 'block print', 'handmade', 'cotton'],
      careInstructions: [
        'Hand Wash Recommended',
        'Mild Detergent Only',
        'Do Not Bleach',
        'Dry in Shade',
      ],
      seo: {
        metaTitle: `${p.title} | BohoBlockPrinted`,
        metaDescription: `Shop ${p.title} - handcrafted block print ${p.subcategory.toLowerCase()}. Premium cotton, ethically made in India.`,
        keywords: ['boho clothing', 'hand block print', 'cotton'],
      },
    });
  }

  await FAQ.insertMany([
    { question: 'What is block printing?', answer: 'Block printing is an ancient textile printing technique where designs are hand-carved onto wooden blocks and stamped onto fabric.', category: 'general', order: 1 },
    { question: 'How should I care for my block print garments?', answer: 'We recommend hand washing with mild detergent, avoiding bleach, and drying in shade to preserve the vibrant colors.', category: 'care', order: 2 },
    { question: 'Do you ship internationally?', answer: 'Yes, we offer worldwide shipping with express options available.', category: 'shipping', order: 3 },
    { question: 'What is your return policy?', answer: 'We accept returns within 14 days of delivery for unused items in original packaging.', category: 'returns', order: 4 },
  ]);

  await Settings.create({
    siteName: 'BohoBlockPrinted',
    tagline: 'Handcrafted With Soul',
    contactEmail: 'hello@bohoblockprinted.com',
    contactPhone: '+91 98765 43210',
    socialMedia: {
      instagram: 'https://instagram.com/bohoblockprinted',
      facebook: 'https://facebook.com/bohoblockprinted',
      pinterest: 'https://pinterest.com/bohoblockprinted',
    },
    heroBanners: [{
      title: 'Handcrafted With Soul',
      subtitle: 'Discover artisanal block prints from the heart of Jaipur',
      ctaText: 'Shop Collection',
      ctaLink: '/shop',
      isActive: true,
      order: 1,
    }],
    shipping: { freeShippingThreshold: 2999, standardRate: 99, expressRate: 199 },
  });

  await Coupon.create({
    code: 'WELCOME10',
    type: 'percentage',
    value: 10,
    minOrderAmount: 1999,
    maxDiscount: 500,
    usageLimit: 1000,
    isActive: true,
    description: 'Welcome discount for new customers',
  });

  console.log('Seed completed successfully!');
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
