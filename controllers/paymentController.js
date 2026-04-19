const pool = require('../config/db');
const Payment = require('../models/paymentModel');
const Collaboration = require('../models/collaborationModel');

const paymentController = {
  createPayment: async (req, res) => {
    try {
      const paymentId = await Payment.create(req.body);
      res.status(201).json({ success: true, paymentId });
    } catch (err) { res.status(500).json({ error: err.message }); }
  },

  markPaid: async (req, res) => {
    try {
      const { paymentId } = req.params;

      // 1. Mark payment as Paid
      await Payment.updateStatus(paymentId, 'Paid');

      // 2. Fetch the linked collaboration_id from the payment record
      const payment = await Payment.getByPaymentId(paymentId);
      if (!payment) return res.status(404).json({ error: 'Payment not found' });

      const { collaboration_id } = payment;

      // 3. Mark collaboration as Completed
      await Collaboration.updateStatus(collaboration_id, 'Completed');

      // 4. Mark the related application as Completed
      await pool.execute(
        `UPDATE applications SET status = 'Completed'
         WHERE campaign_id = (SELECT campaign_id FROM collaborations WHERE collaboration_id = ?)
           AND creator_id = (SELECT creator_id FROM collaborations WHERE collaboration_id = ?)`,
        [collaboration_id, collaboration_id]
      );

      res.json({ success: true, message: 'Payment marked as Paid. Collaboration and application are now Completed.' });
    } catch (err) { res.status(500).json({ error: err.message }); }
  },

  getMyPayments: async (req, res) => {
    try {
      const payments = await Payment.getByBrand(req.user.id);
      res.json(payments);
    } catch (err) { res.status(500).json({ error: err.message }); }
  }
};

module.exports = paymentController;