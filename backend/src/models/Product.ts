
import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
  title: string;
  description: string;
  category: mongoose.Types.ObjectId;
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

const productSchema = new Schema<IProduct>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    brand: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    rating: { type: Number, default: 4.5 },
    reviewsCount: { type: Number, default: 0 },
    stock: { type: Number, default: 100 },
    images: [{ type: String }],
    specs: { type: Schema.Types.Mixed },
    badges: [{ type: String }],
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model<IProduct>('Product', productSchema);
