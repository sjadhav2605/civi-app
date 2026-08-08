const express = require('express');
const router = express.Router();
const vendorController = require('../controllers/vendor.controller');
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/')
  .get(vendorController.getAllVendors)
  .post(vendorController.createVendor);

router.route('/:id')
  .get(vendorController.getVendorById)
  .put(vendorController.updateVendor)
  .delete(vendorController.deleteVendor);

module.exports = router;
