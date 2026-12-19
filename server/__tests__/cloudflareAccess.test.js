const { generateKeyPairSync } = require('crypto');
const express = require('express');
const request = require('supertest');
const jose = require('jose');

const issuer = 'https://test-team.cloudflareaccess.com';
const audience = 'test-audience';
const { publicKey, privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const jwk = { ...publicKey.export({ format: 'jwk' }), kid: 'test-key', alg: 'RS256', use: 'sig' };
const localKeys = jose.createLocalJWKSet({ keys: [jwk] });

jest.mock('../config', () => ({
  cloudflareAccess: {
    enabled: true,
    teamDomain: 'https://test-team.cloudflareaccess.com',
    audience: 'test-audience',
  },
}));
jest.mock('../config/logger', () => ({ warn: jest.fn() }));
jest.doMock('jose', () => ({ ...jose, createRemoteJWKSet: () => localKeys }));

const guard = require('../middleware/cloudflareAccess');
const app = express();
app.get('/protected', guard, (req, res) => res.sendStatus(204));

const token = (claims = { email: 'admin@example.com' }, exp = '5m') => new jose.SignJWT(claims)
  .setProtectedHeader({ alg: 'RS256', kid: 'test-key' })
  .setIssuer(issuer)
  .setAudience(audience)
  .setExpirationTime(exp)
  .sign(privateKey);

test('accepts a signed assertion for the configured team and application', async () => {
  const res = await request(app).get('/protected').set('Cf-Access-Jwt-Assertion', await token());
  expect(res.status).toBe(204);
});

test('rejects missing, invalid, expired and wrong-audience assertions', async () => {
  const values = [
    null,
    'invalid',
    await token({ email: 'admin@example.com' }, '-1m'),
    await token({}),
    await new jose.SignJWT({ email: 'admin@example.com' }).setProtectedHeader({ alg: 'RS256', kid: 'test-key' })
      .setIssuer(issuer).setAudience('other-app').setExpirationTime('5m').sign(privateKey),
    await new jose.SignJWT({ email: 'admin@example.com' }).setProtectedHeader({ alg: 'RS256', kid: 'test-key' })
      .setIssuer('https://other.cloudflareaccess.com').setAudience(audience).setExpirationTime('5m').sign(privateKey),
    await new jose.SignJWT({ email: 'admin@example.com' }).setProtectedHeader({ alg: 'RS256', kid: 'test-key' })
      .setIssuer(issuer).setAudience(audience).sign(privateKey),
  ];
  for (const value of values) {
    const call = request(app).get('/protected');
    if (value) call.set('Cf-Access-Jwt-Assertion', value);
    expect((await call).status).toBe(403);
  }
});
