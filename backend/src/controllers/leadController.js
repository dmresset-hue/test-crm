const leadModel = require('../models/leadModel');

async function createLead(req, res) {
  const payload = {
    ...req.body,
    createdBy: req.user.sub
  };

  const lead = await leadModel.createLead(payload);
  res.status(201).json({ data: lead });
}

async function getLeads(req, res) {
  const leads = await leadModel.listLeads();
  res.status(200).json({ data: leads });
}

module.exports = {
  createLead,
  getLeads
};
