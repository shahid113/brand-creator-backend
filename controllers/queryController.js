const QueryModel = require('../models/queryModel');

const queryController = {
  creatorsAfter2024: async (req, res) => { try { res.json(await QueryModel.creatorsAfter2024()); } catch (e) { res.status(500).json({error: e.message}); } },
  fashionHighBudgetBrands: async (req, res) => { try { res.json(await QueryModel.fashionHighBudgetBrands()); } catch (e) { res.status(500).json({error: e.message}); } },
  creatorsByBrand: async (req, res) => { try { res.json(await QueryModel.creatorsByBrand(req.query.brandId || 1)); } catch (e) { res.status(500).json({error: e.message}); } },
  highestSpendingBrand2025: async (req, res) => { try { res.json(await QueryModel.highestSpendingBrand2025()); } catch (e) { res.status(500).json({error: e.message}); } },
  avgBudgetPerBrand: async (req, res) => { try { res.json(await QueryModel.avgBudgetPerBrand()); } catch (e) { res.status(500).json({error: e.message}); } },
  mostExpensiveCollaboration: async (req, res) => { try { res.json(await QueryModel.mostExpensiveCollaboration()); } catch (e) { res.status(500).json({error: e.message}); } }
};

module.exports = queryController;