const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { HttpError } = require('../utils/http');

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new HttpError(401, 'Authorization token missing'));
  }

  const token = authHeader.slice(7);

  try {
    const payload = jwt.verify(token, env.jwtAccessSecret);
    req.user = payload;
    return next();
  } catch (error) {
    return next(new HttpError(401, 'Invalid or expired token'));
  }
}

function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return next(new HttpError(403, 'Forbidden: insufficient permissions'));
    }
    return next();
  };
}

module.exports = {
  authenticate,
  authorize
};
