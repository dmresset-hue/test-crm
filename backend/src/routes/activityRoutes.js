const express = require('express');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { asyncHandler } = require('../utils/http');
const callLogController = require('../controllers/callLogController');
const followUpController = require('../controllers/followUpController');
const { createCallLogSchema, createFollowUpSchema } = require('../validators/activityValidators');

const router = express.Router();

router.use(authenticate);
router.post('/call-logs', authorize('ADMIN', 'SALES', 'TELECALLER'), validate(createCallLogSchema), asyncHandler(callLogController.createCallLog));
router.post('/follow-ups', authorize('ADMIN', 'SALES', 'TELECALLER'), validate(createFollowUpSchema), asyncHandler(followUpController.createFollowUp));
router.get('/follow-ups/pending', authorize('ADMIN', 'SALES', 'TELECALLER'), asyncHandler(followUpController.listPending));

module.exports = router;
