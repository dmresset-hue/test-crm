const { HttpError } = require('../utils/http');

function errorHandler(err, req, res, next) {
  const statusCode = err instanceof HttpError ? err.statusCode : 500;

  if (statusCode === 500) {
    console.error('Unhandled error', err);
  }

  res.status(statusCode).json({
    error: {
      message: err.message || 'Internal server error',
      details: err.details || null
    }
  });
}

module.exports = errorHandler;
