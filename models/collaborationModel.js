const pool = require('../config/db');

const Collaboration = {
  create: async (data) => {
    const { campaign_id, brand_id, creator_id, start_date, end_date} = data;
    console.log('Creating collaboration with data:', data);
    const [result] = await pool.execute(
      `INSERT INTO collaborations (campaign_id, brand_id, creator_id, start_date, end_date) VALUES (?, ?, ?, ?, ?)`,
      [campaign_id, brand_id, creator_id, start_date, end_date]
    );
    return result.insertId;
  },

  getById: async (id) => {
    const [rows] = await pool.execute('SELECT * FROM collaborations WHERE collaboration_id = ?', [id]);
    return rows[0];
  },

  updateStatus: async (collaborationId, status) => {
    await pool.execute('UPDATE collaborations SET status = ? WHERE collaboration_id = ?', [status, collaborationId]);
  }
};

module.exports = Collaboration;