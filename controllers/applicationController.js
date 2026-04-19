const pool = require('../config/db');
const Application = require('../models/applicationModel');
const Collaboration = require('../models/collaborationModel');

const applicationController = {
  apply: async (req, res) => {
    try {
      const applicationId = await Application.create({ ...req.body, creator_id: req.user.id });
      res.status(201).json({ success: true, applicationId });
    } catch (err) { res.status(500).json({ error: err.message }); }
  },

  getApplicationsForCampaign: async (req, res) => {
    try {
      const applications = await Application.getByCampaign(req.params.campaignId);
      res.json(applications);
    } catch (err) { res.status(500).json({ error: err.message }); }
  },

  getMyApplications: async (req, res) => {
    try {
      const [rows] = await pool.execute(
        'SELECT * FROM applications WHERE creator_id = ?',
        [req.user.id]
      );
      res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
  },

  shortlist: async (req, res) => {
    try {
      await Application.updateStatus(req.params.applicationId, 'Shortlisted');
      const application = await Application.getByApplictionId(req.params.applicationId);
      await Collaboration.create({
        campaign_id: application.campaign_id,
        creator_id: application.creator_id,
        brand_id: req.user.id,
        start_date:application.applied_date.toISOString().split('T')[0],
        end_date: application.deadline.toISOString().split('T')[0]
      });
      res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
  }
};

module.exports = applicationController;