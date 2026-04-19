const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Brand = require('../models/brandModel');
const Creator = require('../models/creatorModel');

const authController = {
  brandSignup: async (req, res) => {
    try {
      const { password, ...data } = req.body;
      const salt = await bcrypt.genSalt(10);
      data.password_hash = await bcrypt.hash(password, salt);
      const brandId = await Brand.create(data);
      res.status(201).json({ success: true, message: 'Brand registered successfully', brandId });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  creatorSignup: async (req, res) => {
    try {
      const { password, ...data } = req.body;
      const salt = await bcrypt.genSalt(10);
      data.password_hash = await bcrypt.hash(password, salt);
      const creatorId = await Creator.create(data);
      res.status(201).json({ success: true, message: 'Creator registered successfully', creatorId });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  brandLogin: async (req, res) => {
    try {
      const { contact_email, password } = req.body;
      const brand = await Brand.findByEmail(contact_email);
      if (!brand || !(await bcrypt.compare(password, brand.password_hash))) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      const token = jwt.sign({ id: brand.brand_id, role: 'brand' }, process.env.JWT_SECRET, { expiresIn: '24h' });
      res.json({ success: true, token, role: 'brand', user: { id: brand.brand_id, name: brand.name } });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  creatorLogin: async (req, res) => {
    try {
      const { contact_email, password } = req.body;
      const creator = await Creator.findByEmail(contact_email);
      if (!creator || !(await bcrypt.compare(password, creator.password_hash))) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      const token = jwt.sign({ id: creator.creator_id, role: 'creator' }, process.env.JWT_SECRET, { expiresIn: '24h' });
      res.json({ success: true, token, role: 'creator', user: { id: creator.creator_id, name: creator.name } });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

module.exports = authController;