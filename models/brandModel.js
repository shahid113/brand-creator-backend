const pool = require('../config/db');

const Brand = {
  create: async (data) => {
    const { name, industry, years_active, contact_email, password_hash, contact_phone, budget_range } = data;
    const [result] = await pool.execute(
      `INSERT INTO brands (name, industry, years_active, contact_email, password_hash, contact_phone, budget_range)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, industry, years_active, contact_email, password_hash, contact_phone, budget_range]
    );
    return result.insertId;
  },

  findByEmail: async (email) => {
    const [rows] = await pool.execute('SELECT * FROM brands WHERE contact_email = ?', [email]);
    return rows[0];
  },

  getById: async (id) => {
    const [rows] = await pool.execute('SELECT brand_id, name, industry, years_active, contact_email, contact_phone, budget_range FROM brands WHERE brand_id = ?', [id]);
    return rows[0];
  },

  getAll: async () => {
    const [rows] = await pool.execute('SELECT brand_id, name, industry, years_active, contact_email, contact_phone, budget_range FROM brands ORDER BY name');
    return rows;
  }
};

module.exports = Brand;