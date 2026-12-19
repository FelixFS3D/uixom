module.exports = (uri) => {
  if (!/^mongodb:\/\/127\.0\.0\.1:[1-9]\d{0,4}\/uixom_test_[a-f0-9]{32}$/.test(uri || '')) {
    throw new Error('Integration tests require a unique local uixom_test database.');
  }
};
