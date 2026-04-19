const express = require('express');
const router = express.Router();
const submissionController = require('../controllers/submissionController');
const authenticate = require('../middleware/auth');
const { route } = require('./campaignRoutes');

router.post('/:collaborationId', authenticate(['creator']), submissionController.submit);
router.get('/:collaborationId', authenticate(), submissionController.getSubmissionsForCollaboration);
router.put('/:collaborationId/verify', authenticate(['brand']), submissionController.verify);

module.exports = router;