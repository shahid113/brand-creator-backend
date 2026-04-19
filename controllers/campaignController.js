const Campaign = require('../models/campaignModel');

const campaignController = {
  create: async (req, res) => {
    try {
      const campaignId = await Campaign.create({ ...req.body, brand_id: req.user.id });
      res.status(201).json({ success: true, campaignId });
    } catch (err) { res.status(500).json({ error: err.message }); }
  },

  getAllOpen: async (req, res) => {
    try {
      const campaigns = await Campaign.getAll();
      res.json(campaigns);
    } catch (err) { res.status(500).json({ error: err.message }); }
  },

  getMyCampaigns: async (req, res) => {
    try {
      const campaigns = await Campaign.getByBrand(req.user.id);
      res.json(campaigns);
    } catch (err) { res.status(500).json({ error: err.message }); }
  }
};

module.exports = campaignController;