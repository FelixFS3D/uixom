const express = require('express');
const request = require('supertest');
const jwt = require('jsonwebtoken');

jest.mock('../config', () => ({ jwt: { secret: 'test-secret-with-enough-characters', expiresIn: '2h' } }));
jest.mock('../config/logger', () => ({ info: jest.fn(), error: jest.fn() }));
jest.mock('../models/User', () => ({ findById: jest.fn(), findOne: jest.fn() }));

const User = require('../models/User');
const { authenticate } = require('../middleware/auth');
const { login } = require('../controllers/authController');
const app = express();
app.use(express.json());
app.use((req, res, next) => { req.cloudflareAccessEmail = 'admin@example.com'; next(); });
app.get('/private', authenticate, (req, res) => res.sendStatus(204));
app.post('/login', login);

test('requires the Access identity to match the authenticated user', async () => {
  const token = jwt.sign({ id: 'user-id' }, 'test-secret-with-enough-characters');
  User.findById.mockResolvedValue({ email: 'admin@example.com', isActive: true });
  expect((await request(app).get('/private').set('Authorization', `Bearer ${token}`)).status).toBe(204);
  User.findById.mockResolvedValue({ email: 'other@example.com', isActive: true });
  expect((await request(app).get('/private').set('Authorization', `Bearer ${token}`)).status).toBe(403);
});

test('does not allow a different account to sign in through an Access identity', async () => {
  const comparePassword = jest.fn();
  User.findOne.mockReturnValue({ select: jest.fn().mockResolvedValue({ email: 'other@example.com', comparePassword }) });
  const res = await request(app).post('/login').send({ email: 'other@example.com', password: 'example-password' });
  expect(res.status).toBe(401);
  expect(comparePassword).not.toHaveBeenCalled();
});
