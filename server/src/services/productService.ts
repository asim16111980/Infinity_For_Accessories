import Product, { IProduct } from '../models/Product';

export const getProducts = async (filters: {
  category?: string;
  featured?: boolean;
  page?: number;
  limit?: number;
  sort?: string;
}) => {
  const query: { category?: string; featured?: boolean } = {};

  if (filters.category) {
    query.category = filters.category;
  }

  if (filters.featured !== undefined) {
    query.featured = filters.featured;
  }

  const limitVal = filters.limit || 12;
  const pageVal = filters.page || 1;
  const skip = (pageVal - 1) * limitVal;

  const sortOptions: { [key: string]: 1 | -1 } = {};
  if (filters.sort === 'price_asc') sortOptions.price = 1;
  else if (filters.sort === 'price_desc') sortOptions.price = -1;
  else if (filters.sort === 'newest') sortOptions.createdAt = -1;
  else sortOptions.createdAt = -1; // default: newest first

  const [products, total] = await Promise.all([
    Product.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limitVal),
    Product.countDocuments(query),
  ]);

  return {
    products,
    pagination: {
      page: pageVal,
      limit: limitVal,
      total,
      totalPages: Math.ceil(total / limitVal),
    },
  };
};

export const getProductById = async (id: string) => {
  const product = await Product.findById(id);
  if (!product) {
    throw new AppError('Product not found', 404);
  }
  return product;
};

export const createProduct = async (data: Omit<IProduct, '_id' | 'createdAt' | 'updatedAt' | 'rating' | 'numReviews'>) => {
  // Ensure at least one image
  if (!data.images || data.images.length === 0) {
    throw new AppError('At least one image is required', 400);
  }

  const product = await Product.create(data);
  return product;
};

export const updateProduct = async (id: string, data: Partial<Omit<IProduct, '_id' | 'createdAt' | 'updatedAt' | 'rating' | 'numReviews'>>) => {
  const product = await Product.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  return product;
};

export const deleteProduct = async (id: string) => {
  const product = await Product.findByIdAndDelete(id);
  if (!product) {
    throw new AppError('Product not found', 404);
  }
  return { message: 'Product deleted successfully' };
};

export const getFeaturedProducts = async () => {
  // For now, return the newest 8 products as featured
  // Later, add a 'featured' boolean field to Product
  const products = await Product.find()
    .sort({ createdAt: -1 })
    .limit(8);
  return products;
};

import { AppError } from '../middleware/errorHandler';

export const productService = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getFeaturedProducts,
};
