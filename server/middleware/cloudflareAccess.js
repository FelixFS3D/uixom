const { createRemoteJWKSet, jwtVerify } = require('jose');
const { cloudflareAccess } = require('../config');
const logger = require('../config/logger');

const keys = cloudflareAccess.enabled
  ? createRemoteJWKSet(new URL('/cdn-cgi/access/certs', cloudflareAccess.teamDomain))
  : null;

module.exports = async (req, res, next) => {
  if (!cloudflareAccess.enabled) return next();

  const token = req.get('Cf-Access-Jwt-Assertion');
  if (!token) return res.status(403).json({ message: 'Cloudflare Access authentication required.' });

  try {
    const { payload } = await jwtVerify(token, keys, {
      issuer: cloudflareAccess.teamDomain,
      audience: cloudflareAccess.audience,
      algorithms: ['RS256'],
      requiredClaims: ['exp'],
    });
    if (typeof payload.email !== 'string' || !payload.email.trim()) {
      return res.status(403).json({ message: 'Cloudflare Access identity is missing an email address.' });
    }
    req.cloudflareAccessEmail = payload.email.trim().toLowerCase();
    return next();
  } catch (error) {
    logger.warn(`Cloudflare Access verification failed: ${error.code || error.name}`);
    return res.status(403).json({ message: 'Cloudflare Access authentication failed.' });
  }
};
