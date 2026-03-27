import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  nameAr: string;
  nameEn?: string;
  descriptionAr: string;
  descriptionEn?: string;
  price: number;
  discount?: number;
  stock: number;
  images: string[];
  category: string;
  rating: number;
  numReviews: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>({
  nameAr: {
    type: String,
    required: [true, 'Arabic name is required'],
    trim: true,
  },
  nameEn: {
    type: String,
    trim: true,
  },
  descriptionAr: {
    type: String,
    required: [true, 'Arabic description is required'],
  },
  descriptionEn: {
    type: String,
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative'],
  },
  discount: {
    type: Number,
    min: [0, 'Discount cannot be negative'],
    max: [100, 'Discount cannot exceed 100%'],
    default: 0,
  },
  stock: {
    type: Number,
    required: [true, 'Stock is required'],
    min: [0, 'Stock cannot be negative'],
    default: 0,
  },
  images: {
    type: [String],
    required: [true, 'At least one image is required'],
    validate: {
      validator: (images: string[]) => images.length >= 1,
      message: 'At least one image URL is required',
    },
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: {
      values: ['necklaces', 'bracelets', 'rings', 'earrings', 'bags', 'scarves'],
      message: 'Invalid category',
    },
  },
  rating: {
    type: Number,
    min: [0, 'Rating cannot be negative'],
    max: [5, 'Rating cannot exceed 5'],
    default: 0,
  },
  numReviews: {
    type: Number,
    min: [0, 'Number of reviews cannot be negative'],
    default: 0,
  },
}, {
  timestamps: true,
});

export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
