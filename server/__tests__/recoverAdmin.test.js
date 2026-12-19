jest.mock('dotenv', () => ({ config: jest.fn() }));
jest.mock('mongoose', () => ({
  connect: jest.fn(),
  disconnect: jest.fn(),
  connection: { host: 'cluster.example.test', name: 'recovery_test' },
}));
jest.mock('bcryptjs', () => ({ hash: jest.fn().mockResolvedValue('hashed-password') }));
jest.mock('../config', () => ({ bcryptRounds: 10 }));
jest.mock('../models/User', () => ({ find: jest.fn(), exists: jest.fn(), updateOne: jest.fn() }));
jest.mock('../scripts/adminTerminal', () => jest.fn());

const mongoose = require('mongoose');
const User = require('../models/User');
const createTerminal = require('../scripts/adminTerminal');
const recoverAdmin = require('../scripts/recoverAdmin');
const originalUri = process.env.MONGODB_URI;

let terminal;

beforeEach(() => {
  jest.clearAllMocks();
  process.env.MONGODB_URI = 'mongodb://127.0.0.1/test';
  const answers = ['recovery_test', 'old@example.com', 'new@example.com', 'RECOVER'];
  const passwords = ['long-test-password', 'long-test-password'];
  terminal = {
    question: jest.fn(async () => answers.shift()),
    passwordQuestion: jest.fn(async () => passwords.shift()),
    close: jest.fn(),
  };
  createTerminal.mockReturnValue(terminal);
  User.find.mockReturnValue({ limit: jest.fn().mockResolvedValue([{ _id: 'admin-id' }]) });
  User.exists.mockResolvedValue(false);
  User.updateOne.mockResolvedValue({ matchedCount: 1 });
});

afterAll(() => {
  if (originalUri === undefined) delete process.env.MONGODB_URI;
  else process.env.MONGODB_URI = originalUri;
});

test('changes only the selected super administrator and never prints the password', async () => {
  const log = jest.spyOn(console, 'log').mockImplementation(() => {});
  try {
    await recoverAdmin();
    expect(User.updateOne).toHaveBeenCalledWith(
      { _id: 'admin-id', email: 'old@example.com', role: 'super_admin' },
      { $set: { email: 'new@example.com', password: 'hashed-password' } },
      { runValidators: true },
    );
    expect(JSON.stringify(log.mock.calls)).not.toContain('long-test-password');
    expect(terminal.close).toHaveBeenCalled();
    expect(mongoose.disconnect).toHaveBeenCalled();
  } finally {
    log.mockRestore();
  }
});

test('refuses to modify an account when the database confirmation is wrong', async () => {
  terminal.question.mockResolvedValueOnce('wrong_database');
  await expect(recoverAdmin()).rejects.toThrow('Database confirmation did not match');
  expect(User.find).not.toHaveBeenCalled();
  expect(User.updateOne).not.toHaveBeenCalled();
});

test('refuses an ambiguous or missing super administrator', async () => {
  User.find.mockReturnValue({ limit: jest.fn().mockResolvedValue([]) });
  await expect(recoverAdmin()).rejects.toThrow('Exactly one matching super administrator');
  expect(User.updateOne).not.toHaveBeenCalled();
});

test('refuses an email already used by another account', async () => {
  User.exists.mockResolvedValue(true);
  await expect(recoverAdmin()).rejects.toThrow('Another account already uses that email');
  expect(User.updateOne).not.toHaveBeenCalled();
});

test('refuses a mismatched password confirmation', async () => {
  terminal.passwordQuestion.mockResolvedValueOnce('long-test-password').mockResolvedValueOnce('different-password');
  await expect(recoverAdmin()).rejects.toThrow('Passwords do not match');
  expect(User.updateOne).not.toHaveBeenCalled();
});

test('refuses to report success if the selected account changed', async () => {
  User.updateOne.mockResolvedValue({ matchedCount: 0 });
  await expect(recoverAdmin()).rejects.toThrow('The account changed during recovery');
});
