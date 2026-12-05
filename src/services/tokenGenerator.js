const crypto = require('crypto');

function generateGuestReviewToken(ttlHours = 48) {
  const token = crypto.randomBytes(32).toString('hex'); // 256-bit token
  const expiresAt = new Date(Date.now() + ttlHours * 3600 * 1000).toISOString();
  return { token, expiresAt, oauthRequired: false };
}

module.exports = { generateGuestReviewToken };
