const jwt = require('jsonwebtoken');
const env = require('../config/env');

function createTokenPair(user) {
  const claims = {
    sub: user.id,
    email: user.email,
    role: user.role,
    fullName: user.full_name
  };

  const accessToken = jwt.sign(claims, env.jwtAccessSecret, {
    expiresIn: env.jwtAccessTtl
  });

  const refreshToken = jwt.sign(claims, env.jwtRefreshSecret, {
    expiresIn: env.jwtRefreshTtl
  });

  return { accessToken, refreshToken };
}

module.exports = {
  createTokenPair
};
