jest.mock('../scripts/adminTerminal', () => jest.fn());

const mongoose = require('mongoose');
const User = require('../models/User');
const createTerminal = require('../scripts/adminTerminal');
const recoverAdmin = require('../scripts/recoverAdmin');

let adminId;
let otherId;
let dbName;

beforeAll(async () => {
  if (!/^mongodb:\/\/127\.0\.0\.1:27017\/uixom_test_[a-f0-9]{32}$/.test(process.env.MONGODB_URI || '')) {
    throw new Error('Recovery integration tests require a unique local uixom_test database.');
  }
  await mongoose.connect(process.env.MONGODB_URI);
  dbName = mongoose.connection.name;
  const admin = await User.create({
    name: 'Recovery Admin', email: 'recovery-old@example.com', password: 'original-test-password', role: 'super_admin',
  });
  const other = await User.create({
    name: 'Other User', email: 'recovery-other@example.com', password: 'other-test-password', role: 'admin',
  });
  adminId = admin._id;
  otherId = other._id;
  await mongoose.disconnect();
});

afterAll(async () => {
  if (!adminId && !otherId) return;
  await mongoose.connect(process.env.MONGODB_URI);
  await User.deleteMany({ _id: { $in: [adminId, otherId].filter(Boolean) } });
  await mongoose.disconnect();
});

test('recovers the selected account while preserving its identity, role and other users', async () => {
  const answers = [dbName, 'recovery-old@example.com', 'recovery-new@example.com', 'RECOVER'];
  createTerminal.mockReturnValue({
    question: jest.fn(async () => answers.shift()),
    passwordQuestion: jest.fn().mockResolvedValue('new-test-password'),
    close: jest.fn(),
  });
  await recoverAdmin();
  await mongoose.connect(process.env.MONGODB_URI);
  const admin = await User.findById(adminId).select('+password');
  const other = await User.findById(otherId);
  expect(admin.email).toBe('recovery-new@example.com');
  expect(admin.role).toBe('super_admin');
  expect(await admin.comparePassword('new-test-password')).toBe(true);
  expect(await admin.comparePassword('original-test-password')).toBe(false);
  expect(other.email).toBe('recovery-other@example.com');
  await mongoose.disconnect();
});
