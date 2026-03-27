import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './src/models/Product.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/infinity';

async function checkDB() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const count = await Product.countDocuments();
    console.log('Total products in database:', count);

    const products = await Product.find({}).limit(5);
    console.log('Sample products:');
    products.forEach(p => {
      console.log({
        _id: p._id,
        nameAr: p.nameAr,
        category: p.category,
        stock: p.stock
      });
    });

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected');
  }
}

checkDB();
