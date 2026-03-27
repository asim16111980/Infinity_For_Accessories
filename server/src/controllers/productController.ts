import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { productService } from '../services/productService';

export const getProducts = asyncHandler(async (req: Request, res: Response) => {
  const { category, featured, page, limit, sort } = req.query;

  // Convert query params to proper types
  const categoryStr = typeof category === 'string' ? category : undefined;
  // Only convert featured if it's explicitly provided
  const featuredBool = featured !== undefined ? featured === 'true' : undefined;
  const pageNum = page ? Number(page) : undefined;
  const limitNum = limit ? Number(limit) : undefined;
  const sortStr = typeof sort === 'string' ? sort : undefined;

  const result = await productService.getProducts({
    category: categoryStr,
    featured: featuredBool,
    page: pageNum,
    limit: limitNum,
    sort: sortStr,
  });

  res.status(200).json(result);
});

export const getProduct = asyncHandler(async (req: Request, res: Response) => {
  const id = req.params.id as string;
  const product = await productService.getProductById(id);
  res.status(200).json({ product });
});

export const createProduct = asyncHandler(async (req: Request, res: Response) => {
  const product = await productService.createProduct(req.body);
  res.status(201).json({ product });
});

export const updateProduct = asyncHandler(async (req: Request, res: Response) => {
  const id = req.params.id as string;
  const product = await productService.updateProduct(id, req.body);
  res.status(200).json({ product });
});

export const deleteProduct = asyncHandler(async (req: Request, res: Response) => {
  const id = req.params.id as string;
  const result = await productService.deleteProduct(id);
  res.status(200).json(result);
});

export const getFeaturedProducts = asyncHandler(async (req: Request, res: Response) => {
  const products = await productService.getFeaturedProducts();
  res.status(200).json(products);
});
