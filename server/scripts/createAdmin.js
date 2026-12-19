require('dotenv').config();
const mongoose = require('mongoose');
const Joi = require('joi');
const User = require('../models/User');
const createTerminal = require('./adminTerminal');
const { passwordSchema } = require('../validators/userSchemas');

async function createAdmin() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required.');
  const terminal = createTerminal();

  try {
    const name = (await terminal.question('Name: ')).trim();
    const email = (await terminal.question('Email: ')).trim().toLowerCase();
    const password = await terminal.passwordQuestion('Password (at least 12 characters): ');
    const confirmation = await terminal.passwordQuestion('Confirm password: ');
    const { error } = Joi.object({
      name: Joi.string().min(2).max(100).required(),
      email: Joi.string().email().required(),
    }).validate({ name, email });
    if (error) throw new Error('Enter a valid name and email address.');
    if (passwordSchema.required().validate(password).error) {
      throw new Error('Password must have at least 12 characters and at most 72 UTF-8 bytes.');
    }
    if (password !== confirmation) throw new Error('Passwords do not match.');

    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
    if (await User.exists({ role: 'super_admin' })) {
      throw new Error('A super administrator already exists. Sign in to manage users; no account was changed.');
    }
    if (await User.exists({ email })) {
      throw new Error('An account with that email already exists. No account was changed.');
    }
    await User.create({ name, email, password, role: 'super_admin', isActive: true });
    console.log('Super administrator created.');
  } finally {
    terminal.close();
    await mongoose.disconnect();
  }
}

if (require.main === module) {
  createAdmin().catch((error) => {
    console.error(`Could not create super administrator: ${error.message}`);
    process.exitCode = 1;
  });
}

module.exports = createAdmin;
