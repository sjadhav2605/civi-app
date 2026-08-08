const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventory.controller');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', inventoryController.getAllInventory);
router.post('/add', inventoryController.addInventory);
router.post('/use', inventoryController.useInventory);

module.exports = router;
