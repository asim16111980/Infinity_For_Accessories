import { z } from 'zod';

export const orderSchema = z.object({
  items: z.array(
    z.object({
      product: z.string(),
      name: z.string(),
      image: z.string().optional(),
      price: z.number(),
      quantity: z.number().int().min(1),
    })
  ).min(1, 'Order must have at least one item'),
  shippingAddress: z.object({
    name: z.string().min(1, 'Name is required'),
    phone: z.string().min(1, 'Phone is required'),
    street: z.string().min(1, 'Street address is required'),
    city: z.string().min(1, 'City is required'),
  }),
  paymentMethod: z.enum(['cash_on_delivery', 'online']),
});

export const orderStatusSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']),
});
