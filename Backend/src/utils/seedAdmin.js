import { User } from '../models/User.js';

export async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) return;

  const existing = await User.findOne({ email }).select('+password');
  if (existing) {
    if (existing.role !== 'admin') {
      existing.role = 'admin';
      await existing.save();
    }
    return;
  }

  await User.create({
    name: process.env.ADMIN_NAME?.trim() || 'Administrator',
    email,
    password,
    role: 'admin'
  });

  console.log(`Admin account ready: ${email}`);
}
