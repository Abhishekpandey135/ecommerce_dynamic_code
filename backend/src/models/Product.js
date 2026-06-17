import mongoose from 'mongoose';

const variantSchema = new mongoose.Schema({
  size: String,
  color: String,
  colorHex: String,
  sku: String,
  stock: { type: Number, default: 0 },
  price: Number,
});

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    shortDescription: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    compareAtPrice: Number,
    discount: { type: Number, default: 0 },
    images: [{ url: String, publicId: String, alt: String }],
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    subcategory: String,
    collection: { type: mongoose.Schema.Types.ObjectId, ref: 'Collection' },
    tags: [String],
    variants: [variantSchema],
    colors: [{ name: String, hex: String }],
    sizes: [String],
    stock: { type: Number, default: 0 },
    sku: String,
    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    isTrending: { type: Boolean, default: false },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    soldCount: { type: Number, default: 0 },
    details: {
      material: { type: String, default: '100% Pure Cotton' },
      craft: { type: String, default: 'Handmade Block Print' },
      fabric: { type: String, default: 'Soft & Breathable Fabric' },
      fit: { type: String, default: 'Relaxed Fit' },
      comfort: { type: String, default: 'Lightweight & Comfortable' },
      origin: { type: String, default: 'Ethically Handmade in India' },
    },
    careInstructions: [String],
    shippingInfo: {
      worldwide: { type: Boolean, default: true },
      expressAvailable: { type: Boolean, default: true },
      processingDays: { type: String, default: '1-3 Business Days' },
    },
    seo: {
      metaTitle: String,
      metaDescription: String,
      keywords: [String],
    },
    lowStockThreshold: { type: Number, default: 5 },
  },
  { timestamps: true }
);

productSchema.index({ title: 'text', tags: 'text', shortDescription: 'text' });
productSchema.index({ category: 1, isActive: 1 });
productSchema.index({ slug: 1 });

const Product = mongoose.model('Product', productSchema);
export default Product;
