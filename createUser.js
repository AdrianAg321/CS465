// createUser.js
require('./app_api/models/db');

const mongoose = require('mongoose');

async function run() {
  if (mongoose.connection.readyState !== 1) {
    await new Promise((resolve, reject) => {
      mongoose.connection.once('open', resolve);
      mongoose.connection.once('error', reject);
    });
  }

  console.log('Connected. Models:', mongoose.modelNames());

  const User = mongoose.model('users');

  const email = 'admin@example.com';
  const name = 'Admin User';
  const password = 'Password123!';

  const existing = await User.findOne({ email });
  if (existing) {
    console.log('User already exists:', email);
    process.exit(0);
  }

  const u = new User();
  u.name = name;
  u.email = email;
  u.setPassword(password);

  await u.save();

  console.log('User created:', email);
  console.log('Password:', password);
  process.exit(0);
}

run().catch((err) => {
  console.error('FAILED:', err);
  process.exit(1);
});
