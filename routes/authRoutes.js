const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/brand/signup', authController.brandSignup);
router.post('/brand/login', authController.brandLogin);
router.post('/creator/signup', authController.creatorSignup);
router.post('/creator/login', authController.creatorLogin);

module.exports = router;