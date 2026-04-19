const pool = require('../config/db');

const Application = {
  create: async (data) => {
    const { campaign_id, creator_id, application_message } = data;
    const [result] = await pool.execute(
      `INSERT INTO applications (campaign_id, creator_id, application_message) VALUES (?, ?, ?)`,
      [campaign_id, creator_id, application_message]
    );
    return result.insertId;
  },

  getByCampaign: async (campaignId) => {
    const [rows] = await pool.execute(`
      SELECT a.*, c.name AS creator_name, c.niche, c.follower_count 
      FROM applications a 
      JOIN creators c ON a.creator_id = c.creator_id 
      WHERE a.campaign_id = ?`, [campaignId]);
    return rows;
  },

  getByApplictionId: async (applicationId) => {
    const [rows] = await pool.execute(`
      SELECT a.*, c.name AS creator_name, c.niche, c.follower_count, cmp.deadline
      FROM applications a
      JOIN creators c ON a.creator_id = c.creator_id
      JOIN campaigns cmp ON a.campaign_id = cmp.campaign_id
      WHERE a.application_id = ?`, [applicationId]);
    return rows[0];
  },

  updateStatus: async (applicationId, status) => {
    await pool.execute('UPDATE applications SET status = ? WHERE application_id = ?', [status, applicationId]);
  }
};

module.exports = Application;