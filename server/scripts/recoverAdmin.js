require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Joi = require('joi');
const User = require('../models/User');
const { bcryptRounds } = require('../config');
const { passwordSchema } = require('../validators/userSchemas');
const createTerminal = require('./adminTerminal');

async function recoverAdmin() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required.');
  const terminal = createTerminal();

  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      autoIndex: false,
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`Connected to host: ${mongoose.connection.host}; database: ${mongoose.connection.name}`);
    const database = await terminal.question('Type the database name to confirm the destination: ');
    if (database !== mongoose.connection.name) throw new Error('Database confirmation did not match; no account was changed.');

    const oldEmail = (await terminal.question('Current super administrator email: ')).trim().toLowerCase();
    const accounts = await User.find({ email: oldEmail, role: 'super_admin' }).limit(2);
    if (accounts.length !== 1) throw new Error('Exactly one matching super administrator is required; no account was changed.');
    const account = accounts[0];
    const newEmail = (await terminal.question('New email (must match Cloudflare Access): ')).trim().toLowerCase();
    if (Joi.string().email().required().validate(newEmail).error) throw new Error('Enter a valid new email address.');
    if (await User.exists({ email: newEmail, _id: { $ne: account._id } })) {
      throw new Error('Another account already uses that email; no account was changed.');
    }
    const password = await terminal.passwordQuestion('New password (at least 12 characters): ');
    const confirmation = await terminal.passwordQuestion('Confirm new password: ');
    if (passwordSchema.required().validate(password).error) {
      throw new Error('Password must have at least 12 characters and at most 72 UTF-8 bytes.');
    }
    if (password !== confirmation) throw new Error('Passwords do not match.');
    if (await terminal.question('Type RECOVER to change this account: ') !== 'RECOVER') {
      throw new Error('Recovery cancelled; no account was changed.');
    }

    const hash = await bcrypt.hash(password, bcryptRounds);
    const result = await User.updateOne(
      { _id: account._id, email: oldEmail, role: 'super_admin' },
      { $set: { email: newEmail, password: hash } },
      { runValidators: true },
    );
    if (result.matchedCount !== 1) throw new Error('The account changed during recovery; no account was changed.');
    console.log('Super administrator credentials updated. Account activation status was not changed.');
  } finally {
    terminal.close();
    await mongoose.disconnect();
  }
}

if (require.main === module) {
  recoverAdmin().catch((error) => {
    console.error(`Could not recover super administrator: ${error.message}`);
    process.exitCode = 1;
  });
}

module.exports = recoverAdmin;
