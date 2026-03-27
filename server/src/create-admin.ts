import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './models/User';
import { generateToken } from './utils/generateToken';

// Load environment variables
dotenv.config();

// Database connection string from env
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/infinity';

// Admin user data - can be overridden via environment variables
const ADMIN_DATA = {
  name: process.env.ADMIN_NAME || 'Admin User',
  email: process.env.ADMIN_EMAIL || 'admin@infinity.com',
  password: process.env.ADMIN_PASSWORD || 'Admin@123456', // Change this in production!
  role: 'admin' as const,
};

async function createAdmin() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: ADMIN_DATA.email });
    if (existingAdmin) {
      console.log(`Admin user with email ${ADMIN_DATA.email} already exists.`);
      console.log('Updating role to admin...');
      existingAdmin.role = 'admin';
      await existingAdmin.save();
      console.log('User role updated to admin.');
      console.log('\nAdmin User Info:');
      console.log(`Email: ${existingAdmin.email}`);
      console.log(`Name: ${existingAdmin.name}`);
      console.log(`Role: ${existingAdmin.role}`);
      return;
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(ADMIN_DATA.password, 12);

    // Create admin user
    const admin = await User.create({
      name: ADMIN_DATA.name,
      email: ADMIN_DATA.email.toLowerCase(),
      password: hashedPassword,
      role: ADMIN_DATA.role,
    });

    // Generate token
    const tokenPayload = {
      userId: admin._id.toString(),
      email: admin.email,
      role: admin.role,
    };
    const token = generateToken(tokenPayload);

    console.log('✅ Admin user created successfully!\n');
    console.log('Admin User Info:');
    console.log(`Email: ${admin.email}`);
    console.log(`Password: ${ADMIN_DATA.password}`);
    console.log(`Name: ${admin.name}`);
    console.log(`Role: ${admin.role}`);
    console.log(`Token: ${token}`);
    console.log('\n🔐 Use these credentials to log in at http://localhost:5173/login');
    console.log('⚠️  Change the password after first login for security!');

  } catch (error) {
    console.error('Error creating admin user:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  }
}

createAdmin();
