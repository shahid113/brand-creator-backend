const express = require('express');
const router = express.Router();
const collaborationController = require('../controllers/collaborationController');
const authenticate = require('../middleware/auth');

router.get('/my', authenticate(), collaborationController.getMyCollaborations);

module.exports = router;