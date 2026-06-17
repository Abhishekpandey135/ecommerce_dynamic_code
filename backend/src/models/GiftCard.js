import mongoose from 'mongoose';

const giftCardSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true },
    amount: { type: Number, required: true },
    balance: { type: Number, required: true },
    purchasedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    recipientEmail: String,
    recipientName: String,
    message: String,
    isActive: { type: Boolean, default: true },
    expiresAt: Date,
    usedBy: [{ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, amount: Number, usedAt: Date }],
  },
  { timestamps: true }
);

const GiftCard = mongoose.model('GiftCard', giftCardSchema);
export default GiftCard;
