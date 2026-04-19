const express = require('express');
const router = express.Router();
const brandController = require('../controllers/brandController');
const authenticate = require('../middleware/auth');

router.get('/', authenticate(['brand']), brandController.getAll);
router.get('/profile', authenticate(['brand']), brandController.getProfile);

module.exports = router;