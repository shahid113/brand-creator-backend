const pool = require('../config/db');

const Creator = {
  create: async (data) => {
    const { name, niche, contact_email, password_hash, contact_phone, follower_count, platform, engagement_metrics, pricing_expectations, portfolio=null, social_links=null } = data;
    const [result] = await pool.execute(
      `INSERT INTO creators (name, niche, contact_email, password_hash, contact_phone, follower_count, platform, engagement_metrics, pricing_expectations, portfolio, social_links)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, niche, contact_email, password_hash, contact_phone, follower_count, platform, engagement_metrics, pricing_expectations, portfolio, social_links]
    );
    return result.insertId;
  },

  findByEmail: async (email) => {
    const [rows] = await pool.execute('SELECT * FROM creators WHERE contact_email = ?', [email]);
    return rows[0];
  },

  getById: async (id) => {
    const [rows] = await pool.execute('SELECT * FROM creators WHERE creator_id = ?', [id]);
    return rows[0];
  },

  getAll: async () => {
    const [rows] = await pool.execute('SELECT * FROM creators ORDER BY follower_count DESC');
    return rows;
  }
};

module.exports = Creator;