import Order, { IOrder } from '../models/Order';
import Product, { IProduct } from '../models/Product';

export const createOrder = async (userId: string, userData: { name: string; email: string }, data: {
  items: Array<{
    product: string;
    name: string;
    image?: string;
    price: number;
    quantity: number;
  }>;
  shippingAddress: {
    name: string;
    phone: string;
    street: string;
    city: string;
  };
  paymentMethod: 'cash_on_delivery' | 'online';
}) => {
  // Validate products exist and get current prices for snapshot
  const productIds = data.items.map(item => item.product);
  const products: IProduct[] = await Product.find({ _id: { $in: productIds } });

  const productMap = new Map(products.map(p => [p._id.toString(), p]));

  const validatedItems = data.items.map(item => {
    const product = productMap.get(item.product.toString());
    if (!product) {
      throw new AppError(`Product not found: ${item.product}`, 404);
    }

    if (product.stock < item.quantity) {
      throw new AppError(`Insufficient stock for product: ${item.name}`, 400);
    }

    // Use current price from database, not from frontend (for safety)
    return {
      product: item.product,
      name: item.name,
      image: item.image || product.images[0],
      price: product.price,
      quantity: item.quantity,
    };
  });

  // Atomically decrement stock with validation and rollback on failure
  const decremented: { product: string; quantity: number }[] = [];
  try {
    for (const item of validatedItems) {
      // Use atomic findAndModify with condition to ensure stock sufficient
      const result = await Product.findOneAndUpdate(
        { _id: item.product, stock: { $gte: item.quantity } },
        { $inc: { stock: -item.quantity } }
      );
      if (!result) {
        throw new AppError(`Insufficient stock for product: ${item.name}`, 400);
      }
      decremented.push({ product: item.product, quantity: item.quantity });
    }
  } catch (err) {
    // Rollback any stock decrements made before the error
    await Promise.all(
      decremented.map(d =>
        Product.findByIdAndUpdate(d.product, { $inc: { stock: d.quantity } })
      )
    );
    throw err;
  }

  // Calculate total: items subtotal + shipping
  const itemsTotal = validatedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Free shipping if items subtotal > 500 EGP, else 50 EGP
  const shippingCost = itemsTotal > 500 ? 0 : 50;
  const total = itemsTotal + shippingCost;

  const order = await Order.create({
    user: {
      _id: userId,
      name: userData.name,
      email: userData.email,
    },
    items: validatedItems,
    shippingAddress: data.shippingAddress,
    paymentMethod: data.paymentMethod,
    total,
    status: 'pending',
  });

  return order;
};

export const getMyOrders = async (userId: string) => {
  const orders = await Order.find({ user: userId })
    .sort({ createdAt: -1 });
  return orders as IOrder[];
};

export const getAllOrders = async () => {
  const orders = await Order.find()
    .sort({ createdAt: -1 });
  return orders as IOrder[];
};

export const getOrderById = async (orderId: string, userId?: string, userRole?: string) => {
  const order = await Order.findById(orderId);

  if (!order) {
    throw new AppError('Order not found', 404);
  }

  // User can only see their own orders unless admin
  if (userRole !== 'admin' && order.user._id.toString() !== userId) {
    throw new AppError('Not authorized to access this order', 403);
  }

  return order as IOrder;
};

export const updateOrderStatus = async (orderId: string, status: string) => {
  const allowedStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
  if (!allowedStatuses.includes(status)) {
    throw new AppError('Invalid status', 400);
  }

  const order = await Order.findByIdAndUpdate(
    orderId,
    { status },
    { new: true, runValidators: true }
  );

  if (!order) {
    throw new AppError('Order not found', 404);
  }

  return order;
};

import { AppError } from '../middleware/errorHandler';

export const orderService = {
  createOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
};
