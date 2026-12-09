
import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: 'admin' | 'customer';
  refreshToken?: string;
  resetToken?: string;
  resetTokenExpiry?: Date;
  addresses: Array<{ label: string; address: string }>;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'customer'], default: 'customer' },
    refreshToken: { type: String },
    resetToken: { type: String },
    resetTokenExpiry: { type: Date },
    addresses: [
      {
        label: { type: String, default: 'Home' },
        address: { type: String },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', userSchema);
