const Brand = require('../models/brandModel');

const brandController = {
  getAll: async (req, res) => {
    try {
      const brands = await Brand.getAll();
      res.json(brands);
    } catch (err) { res.status(500).json({ error: err.message }); }
  },

  getProfile: async (req, res) => {
    try {
      const brand = await Brand.getById(req.user.id);
      res.json(brand);
    } catch (err) { res.status(500).json({ error: err.message }); }
  }
};

module.exports = brandController;