const express = require('express');
const router = express.Router();
const creatorController = require('../controllers/creatorController');
const authenticate = require('../middleware/auth');

router.get('/', authenticate(['creator']), creatorController.getAll);
router.get('/profile', authenticate(['creator']), creatorController.getProfile);

module.exports = router;