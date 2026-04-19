const pool = require('../config/db');

const Submission = {
  create: async (data) => {
    const { collaboration_id, content_link, notes } = data;
    const [result] = await pool.execute(
      `INSERT INTO submissions (collaboration_id, content_link, notes) VALUES (?, ?, ?)`,
      [collaboration_id, content_link, notes]
    );
    return result.insertId;
  },

  verify: async (collaborationId, verified) => {
    await pool.execute(
      `UPDATE submissions SET verified = ?, verified_date = NOW() WHERE collaboration_id = ?`,
      [verified, collaborationId]
    );
  },

  getByCollaboration: async (collaborationId) => {
    const [rows] = await pool.execute(
      `SELECT s.*, c.name AS creator_name, c.niche, c.follower_count 
       FROM submissions s 
       JOIN collaborations col ON s.collaboration_id = col.collaboration_id 
       JOIN creators c ON col.creator_id = c.creator_id 
       WHERE s.collaboration_id = ?`, [collaborationId]
    );
    return rows;
  }
};

module.exports = Submission;