const pool = require('../config/db');

const Campaign = {
  create: async (data) => {
    const { brand_id, title, product_details, platform_preference, creator_niche, audience_requirements, budget, deliverables, deadline, ad_integration_requirements } = data;
    const [result] = await pool.execute(
      `INSERT INTO campaigns (brand_id, title, product_details, platform_preference, creator_niche, audience_requirements, budget, deliverables, deadline, ad_integration_requirements)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [brand_id, title, product_details, platform_preference, creator_niche, audience_requirements, budget, deliverables, deadline, ad_integration_requirements]
    );
    return result.insertId;
  },

  getAll: async () => {
    const [rows] = await pool.execute('SELECT * FROM campaigns WHERE status = "Open" ORDER BY created_at DESC');
    return rows;
  },

  getByBrand: async (brandId) => {
    const [rows] = await pool.execute('SELECT * FROM campaigns WHERE brand_id = ? ORDER BY created_at DESC', [brandId]);
    return rows;
  },

  getById: async (id) => {
    const [rows] = await pool.execute('SELECT * FROM campaigns WHERE campaign_id = ?', [id]);
    return rows[0];
  }
};

module.exports = Campaign;