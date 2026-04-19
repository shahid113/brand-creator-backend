const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const authenticate = require('../middleware/auth');

router.post('/', authenticate(['brand']), paymentController.createPayment);
router.get('/my', authenticate(['brand']), paymentController.getMyPayments);
router.put('/:paymentId/paid', authenticate(['brand']), paymentController.markPaid);

module.exports = router;