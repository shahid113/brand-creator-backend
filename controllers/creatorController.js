const Creator = require('../models/creatorModel');

const creatorController = {
  getAll: async (req, res) => {
    try {
      const creators = await Creator.getAll();
      res.json(creators);
    } catch (err) { res.status(500).json({ error: err.message }); }
  },

  getProfile: async (req, res) => {
    try {
      const creator = await Creator.getById(req.user.id);
      res.json(creator);
    } catch (err) { res.status(500).json({ error: err.message }); }
  }
};

module.exports = creatorController;