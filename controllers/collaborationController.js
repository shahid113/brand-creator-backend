const Collaboration = require('../models/collaborationModel');

const collaborationController = {
  getMyCollaborations: async (req, res) => {
    try {
      // Simple query for demo
      const [rows] = await require('../config/db').execute(`
        SELECT * FROM collaborations WHERE ${req.user.role === 'brand' ? 'brand_id' : 'creator_id'} = ?`, [req.user.id]);
      res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
  }
};

module.exports = collaborationController;