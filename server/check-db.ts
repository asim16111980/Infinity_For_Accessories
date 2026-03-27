import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

// Load env from server directory
dotenv.config({ path: path.join(__dirname, '.env') });

// Import Product model
import Product from './src/models/Product';

async function check() {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/infinity';
    console.log('Connecting to:', uri);
    await mongoose.connect(uri);
    console.log('Connected');

    const count = await Product.countDocuments();
    console.log('Total products:', count);

    const products = await Product.find({});
    console.log('All products:');
    products.forEach(p => {
      console.log(`- ${p._id}: ${p.nameAr} (${p.category}) stock:${p.stock}`);
    });

    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

check();
