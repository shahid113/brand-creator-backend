const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const authenticate = require('../middleware/auth');

router.post('/', authenticate(['creator']), applicationController.apply);
router.get('/my', authenticate(['creator']), applicationController.getMyApplications);
router.get('/campaign/:campaignId', authenticate(['brand']), applicationController.getApplicationsForCampaign);
router.put('/:applicationId/shortlist', authenticate(['brand']), applicationController.shortlist);

module.exports = router;