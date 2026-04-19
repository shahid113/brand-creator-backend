const express = require('express');
const router = express.Router();
const queryController = require('../controllers/queryController');

router.get('/creators-after-2024', queryController.creatorsAfter2024);
router.get('/fashion-high-budget', queryController.fashionHighBudgetBrands);
router.get('/creators-by-brand', queryController.creatorsByBrand);
router.get('/highest-spending-2025', queryController.highestSpendingBrand2025);
router.get('/avg-budget-per-brand', queryController.avgBudgetPerBrand);
router.get('/most-expensive-collaboration', queryController.mostExpensiveCollaboration);

module.exports = router;