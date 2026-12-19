process.env.NODE_ENV = 'test';
process.env.CF_ACCESS_ENABLED = 'true';
process.env.CF_ACCESS_TEAM_DOMAIN = 'https://test-team.cloudflareaccess.com';
process.env.CF_ACCESS_AUDIENCE = 'test-audience';

jest.mock('../db', () => ({}));

const request = require('supertest');
const app = require('../app');

test.each([
  ['post', '/api/auth/login'],
  ['get', '/api/auth/me'],
  ['get', '/api/users'],
  ['get', '/api/requests'],
  ['get', '/api/requests/stats'],
  ['get', '/api/requests/123'],
  ['patch', '/api/requests/123'],
  ['post', '/api/requests/123/notes'],
  ['delete', '/api/requests/123'],
  ['get', '/api-docs/'],
])('rejects %s %s without an Access assertion', async (method, path) => {
  const res = await request(app)[method](path);
  expect(res.status).toBe(403);
});

test('public contact endpoint remains reachable without an Access assertion', async () => {
  const res = await request(app).post('/api/public/requests').send({});
  expect(res.status).toBe(400);
  expect(res.body.code).toBe('VALIDATION_ERROR');
});

test('Swagger includes the documented authentication and request endpoints', () => {
  const specs = require('../config/swagger');
  expect(specs.paths['/api/auth/login'].post).toBeDefined();
  expect(specs.paths['/api/requests'].get).toBeDefined();
});
