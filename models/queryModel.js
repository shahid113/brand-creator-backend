const pool = require('../config/db');

const QueryModel = {
  creatorsAfter2024: async () => {
    const [rows] = await pool.execute(`
      SELECT cr.name, cr.niche, cr.follower_count, a.applied_date, c.title AS campaign_title
      FROM creators cr
      JOIN applications a ON cr.creator_id = a.creator_id
      JOIN campaigns c ON a.campaign_id = c.campaign_id
      WHERE a.applied_date > '2024-01-31'
      ORDER BY a.applied_date DESC
    `);
    return rows;
  },

  fashionHighBudgetBrands: async () => {
    const [rows] = await pool.execute(`
      SELECT DISTINCT b.name, b.industry, c.budget, c.title
      FROM brands b
      JOIN campaigns c ON b.brand_id = c.brand_id
      WHERE b.industry = 'Fashion' AND c.budget > 50000
      ORDER BY c.budget DESC
    `);
    return rows;
  },

  creatorsByBrand: async (brandId) => {
    const [rows] = await pool.execute(`
      SELECT cr.name, a.status, c.title
      FROM creators cr
      JOIN applications a ON cr.creator_id = a.creator_id
      JOIN campaigns c ON a.campaign_id = c.campaign_id
      WHERE c.brand_id = ?
      ORDER BY a.applied_date DESC
    `, [brandId]);
    return rows;
  },

  highestSpendingBrand2025: async () => {
    const [rows] = await pool.execute(`
      SELECT b.name, SUM(p.total_amount) as total_spent
      FROM brands b
      JOIN payments p ON b.brand_id = p.brand_id
      WHERE YEAR(p.payment_date) = 2025
      GROUP BY b.brand_id
      ORDER BY total_spent DESC LIMIT 1
    `);
    return rows[0] || { message: 'No data for 2025' };
  },

  avgBudgetPerBrand: async () => {
    const [rows] = await pool.execute(`
      SELECT b.name, AVG(c.budget) as avg_budget, COUNT(col.collaboration_id) as total_collabs
      FROM brands b
      JOIN campaigns c ON b.brand_id = c.brand_id
      LEFT JOIN collaborations col ON c.campaign_id = col.campaign_id
      GROUP BY b.brand_id
    `);
    return rows;
  },

  mostExpensiveCollaboration: async () => {
    const [rows] = await pool.execute(`
      SELECT b.name AS brand_name, cr.name AS creator_name, p.total_amount, s.content_link
      FROM payments p
      JOIN collaborations col ON p.collaboration_id = col.collaboration_id
      JOIN brands b ON p.brand_id = b.brand_id
      JOIN creators cr ON col.creator_id = cr.creator_id
      LEFT JOIN submissions s ON col.collaboration_id = s.collaboration_id
      ORDER BY p.total_amount DESC LIMIT 1
    `);
    return rows[0];
  }
};

module.exports = QueryModel;