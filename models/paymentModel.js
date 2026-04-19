const pool = require('../config/db');

const Payment = {
  create: async (data) => {
    const { collaboration_id, brand_id, total_amount } = data;
    const [result] = await pool.execute(
      `INSERT INTO payments (collaboration_id, brand_id, total_amount) VALUES (?, ?, ?)`,
      [collaboration_id, brand_id, total_amount]
    );
    return result.insertId;
  },

  updateStatus: async (paymentId, status) => {
    await pool.execute('UPDATE payments SET payment_status = ?, payment_date = NOW() WHERE payment_id = ?', [status, paymentId]);
  },

  getByPaymentId: async (paymentId) => {
    const [rows] = await pool.execute('SELECT * FROM payments WHERE payment_id = ?', [paymentId]);
    return rows[0];
  },

  getByBrand: async (brandId) => {
    const [rows] = await pool.execute('SELECT * FROM payments WHERE brand_id = ?', [brandId]);
    return rows;
  }
};

module.exports = Payment;