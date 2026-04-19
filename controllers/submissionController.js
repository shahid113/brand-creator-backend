const Submission = require('../models/submissionModel');
const { get } = require('../routes/campaignRoutes');

const submissionController = {
  submit: async (req, res) => {
    try {
      const submissionId = await Submission.create({ ...req.body, collaboration_id: req.params.collaborationId });
      res.status(201).json({ success: true, submissionId });
    } catch (err) { res.status(500).json({ error: err.message }); }
  },

  verify: async (req, res) => {
    try {
      await Submission.verify(req.params.collaborationId, true);
      res.json({ success: true, message: 'Submission verified' });
    } catch (err) { res.status(500).json({ error: err.message }); }
  },

  getSubmissionsForCollaboration: async (req, res) => {
    try {
      const submissions = await Submission.getByCollaboration(req.params.collaborationId);
      res.json(submissions);
    } catch (err) { res.status(500).json({ error: err.message }); }
  }
};

module.exports = submissionController;