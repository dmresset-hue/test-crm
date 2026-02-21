const Joi = require('joi');

const createCallLogSchema = Joi.object({
  leadId: Joi.string().uuid().required(),
  outcome: Joi.string().valid('CONNECTED', 'NO_ANSWER', 'BUSY', 'NOT_INTERESTED', 'CALL_BACK').required(),
  callDirection: Joi.string().valid('INBOUND', 'OUTBOUND').required(),
  durationSeconds: Joi.number().integer().min(0).max(7200).required(),
  notes: Joi.string().max(2000).allow(null, ''),
  nextFollowUpAt: Joi.date().iso().allow(null)
});

const createFollowUpSchema = Joi.object({
  leadId: Joi.string().uuid().required(),
  dueAt: Joi.date().iso().required(),
  channel: Joi.string().valid('CALL', 'WHATSAPP', 'EMAIL', 'SITE_VISIT').required(),
  notes: Joi.string().max(2000).allow(null, ''),
  priority: Joi.string().valid('LOW', 'MEDIUM', 'HIGH').required()
});

module.exports = {
  createCallLogSchema,
  createFollowUpSchema
};
