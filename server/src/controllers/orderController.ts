import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { orderService } from '../services/orderService';

export const createOrder = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user!._id.toString();
  const userData = {
    name: req.user!.name,
    email: req.user!.email,
  };

  const order = await orderService.createOrder(userId, userData, req.body);
  res.status(201).json({ order });
});

export const getMyOrders = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user!._id.toString();
  const orders = await orderService.getMyOrders(userId);
  res.status(200).json({ orders });
});

export const getAllOrders = asyncHandler(async (req: Request, res: Response) => {
  const orders = await orderService.getAllOrders();
  res.status(200).json({ orders });
});

export const getOrder = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user!._id.toString();
  const userRole = req.user?.role;
  const id = req.params.id as string;

  const order = await orderService.getOrderById(id, userId, userRole);
  res.status(200).json({ order });
});

export const updateOrderStatus = asyncHandler(async (req: Request, res: Response) => {
  const { status } = req.body;
  const id = req.params.id as string;
  const order = await orderService.updateOrderStatus(id, status);
  res.status(200).json({ order });
});
