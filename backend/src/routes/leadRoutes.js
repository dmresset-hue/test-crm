const express = require('express');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { asyncHandler } = require('../utils/http');
const leadController = require('../controllers/leadController');
const { createLeadSchema } = require('../validators/leadValidators');

const router = express.Router();

router.use(authenticate);
router.get('/', authorize('ADMIN', 'SALES', 'TELECALLER'), asyncHandler(leadController.getLeads));
router.post('/', authorize('ADMIN', 'SALES', 'TELECALLER'), validate(createLeadSchema), asyncHandler(leadController.createLead));

module.exports = router;
