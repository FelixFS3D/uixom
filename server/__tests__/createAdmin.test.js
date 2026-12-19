jest.mock('dotenv', () => ({ config: jest.fn() }));
jest.mock('mongoose', () => ({ connect: jest.fn(), disconnect: jest.fn() }));
jest.mock('../models/User', () => ({ exists: jest.fn(), create: jest.fn() }));
jest.mock('readline', () => ({ createInterface: jest.fn() }));

const mongoose = require('mongoose');
const readline = require('readline');
const User = require('../models/User');
const createAdmin = require('../scripts/createAdmin');

const originalStdinTTY = Object.getOwnPropertyDescriptor(process.stdin, 'isTTY');
const originalStdoutTTY = Object.getOwnPropertyDescriptor(process.stdout, 'isTTY');
const originalUri = process.env.MONGODB_URI;

beforeEach(() => {
  Object.defineProperty(process.stdin, 'isTTY', { value: true, configurable: true });
  Object.defineProperty(process.stdout, 'isTTY', { value: true, configurable: true });
  process.env.MONGODB_URI = 'mongodb://127.0.0.1/test';
  jest.clearAllMocks();
  const answers = ['Test Admin', 'admin@example.com', 'long-test-password', 'long-test-password'];
  readline.createInterface.mockReturnValue({
    question: jest.fn((prompt, callback) => callback(answers.shift())),
    close: jest.fn(),
  });
});

afterAll(() => {
  if (originalStdinTTY) Object.defineProperty(process.stdin, 'isTTY', originalStdinTTY);
  else delete process.stdin.isTTY;
  if (originalStdoutTTY) Object.defineProperty(process.stdout, 'isTTY', originalStdoutTTY);
  else delete process.stdout.isTTY;
  if (originalUri === undefined) delete process.env.MONGODB_URI;
  else process.env.MONGODB_URI = originalUri;
});

test('creates a super administrator without printing the password', async () => {
  User.exists.mockResolvedValue(false);
  const output = jest.spyOn(process.stdout, 'write').mockImplementation(() => true);
  const log = jest.spyOn(console, 'log').mockImplementation(() => {});
  try {
    await createAdmin();
    expect(User.create).toHaveBeenCalledWith(expect.objectContaining({ email: 'admin@example.com', role: 'super_admin' }));
    expect(JSON.stringify([...output.mock.calls, ...log.mock.calls])).not.toContain('long-test-password');
    expect(mongoose.disconnect).toHaveBeenCalled();
  } finally {
    output.mockRestore();
    log.mockRestore();
  }
});

test('does not modify an existing super administrator', async () => {
  User.exists.mockResolvedValue(true);
  const output = jest.spyOn(process.stdout, 'write').mockImplementation(() => true);
  try {
    await expect(createAdmin()).rejects.toThrow('already exists');
    expect(User.create).not.toHaveBeenCalled();
    expect(mongoose.disconnect).toHaveBeenCalled();
  } finally {
    output.mockRestore();
  }
});
