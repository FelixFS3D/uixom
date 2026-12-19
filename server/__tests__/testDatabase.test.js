const requireTestDatabase = require('./helpers/testDatabase.cjs');

test('accepts a uniquely named local test database on a custom port', () => {
  expect(() => requireTestDatabase(`mongodb://127.0.0.1:12345/uixom_test_${'a'.repeat(32)}`)).not.toThrow();
});

test.each([
  undefined,
  'mongodb://127.0.0.1:27017/uixom',
  'mongodb://localhost:27017/uixom_test_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  'mongodb://example.com:27017/uixom_test_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
])('rejects unsafe integration test database %s', (uri) => {
  expect(() => requireTestDatabase(uri)).toThrow('Integration tests require a unique local uixom_test database.');
});
