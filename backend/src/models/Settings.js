import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    siteName: { type: String, default: 'BohoBlockPrinted' },
    tagline: { type: String, default: 'Handcrafted With Soul' },
    logo: { url: String, publicId: String },
    favicon: { url: String, publicId: String },
    contactEmail: String,
    contactPhone: String,
    address: String,
    socialMedia: {
      instagram: String,
      facebook: String,
      pinterest: String,
      youtube: String,
      twitter: String,
    },
    seo: {
      defaultTitle: String,
      defaultDescription: String,
      defaultKeywords: [String],
      ogImage: String,
    },
    email: {
      smtpHost: String,
      smtpPort: Number,
      smtpUser: String,
      fromEmail: String,
      fromName: String,
    },
    payment: {
      razorpayEnabled: { type: Boolean, default: true },
      stripeEnabled: { type: Boolean, default: true },
      codEnabled: { type: Boolean, default: true },
    },
    shipping: {
      freeShippingThreshold: { type: Number, default: 2999 },
      standardRate: { type: Number, default: 99 },
      expressRate: { type: Number, default: 199 },
      processingDays: { type: String, default: '1-3 Business Days' },
    },
    heroBanners: [{
      title: String,
      subtitle: String,
      image: { url: String, publicId: String },
      ctaText: String,
      ctaLink: String,
      isActive: { type: Boolean, default: true },
      order: Number,
    }],
    homepageSections: mongoose.Schema.Types.Mixed,
    giftCardsEnabled: { type: Boolean, default: true },
    darkModeEnabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Settings = mongoose.model('Settings', settingsSchema);
export default Settings;
