const Joi = require('joi');

const createLeadSchema = Joi.object({
  fullName: Joi.string().min(2).max(120).required(),
  primaryPhone: Joi.string().pattern(/^[0-9+\-]{8,20}$/).required(),
  secondaryPhone: Joi.string().pattern(/^[0-9+\-]{8,20}$/).allow(null, ''),
  email: Joi.string().email().allow(null, ''),
  source: Joi.string().valid('FACEBOOK', 'WHATSAPP', 'CALL').required(),
  budgetMin: Joi.number().integer().min(0).allow(null),
  budgetMax: Joi.number().integer().min(0).allow(null),
  locationPreference: Joi.string().max(255).allow(null, ''),
  status: Joi.string()
    .valid('NEW', 'CONTACTED', 'SITE_VISIT_SCHEDULED', 'NEGOTIATION', 'WON', 'LOST')
    .optional(),
  assignedTo: Joi.string().uuid().allow(null, ''),
  notes: Joi.string().max(2000).allow(null, '')
});

module.exports = {
  createLeadSchema
};
