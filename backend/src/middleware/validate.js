const { HttpError } = require('../utils/http');

function validate(schema, source = 'body') {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      return next(new HttpError(422, 'Validation failed', error.details));
    }

    req[source] = value;
    return next();
  };
}

module.exports = validate;
