const express = require('express');
const router = express.Router();
const campaignController = require('../controllers/campaignController');
const authenticate = require('../middleware/auth');

router.post('/', authenticate(['brand']), campaignController.create);
router.get('/open', campaignController.getAllOpen);
router.get('/my', authenticate(['brand']), campaignController.getMyCampaigns);

module.exports = router;