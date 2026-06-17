import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/User.js';

dotenv.config();

const admins = [
  {
    firstName: 'Admin',
    lastName: 'Abhi',
    email: 'adminabhi@gmail.com',
    password: 'adminabhi@123',
    role: 'admin',
  },
  {
    firstName: 'Admin',
    lastName: 'BohoBlock',
    email: 'admin@bohoblockprinted.com',
    password: 'Admin@123',
    role: 'admin',
  },
];

const createAdmins = async () => {
  await connectDB();

  for (const adminData of admins) {
    const existing = await User.findOne({ email: adminData.email });
    if (existing) {
      existing.password = adminData.password;
      existing.role = 'admin';
      existing.isEmailVerified = true;
      await existing.save();
      console.log('Admin updated:', adminData.email);
    } else {
      await User.create({ ...adminData, isEmailVerified: true });
      console.log('Admin created:', adminData.email);
    }
  }

  // Fix any old unverified users so they can login
  await User.updateMany({ isEmailVerified: false }, { isEmailVerified: true });
  console.log('All users marked as verified.');
  process.exit(0);
};

createAdmins().catch((err) => {
  console.error(err);
  process.exit(1);
});
