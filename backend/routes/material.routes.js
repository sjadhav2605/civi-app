const express = require('express');
const router = express.Router();
const materialController = require('../controllers/material.controller');
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/')
  .get(materialController.getAllMaterials)
  .post(materialController.createMaterial);

router.route('/:id')
  .put(materialController.updateMaterial)
  .delete(materialController.deleteMaterial);

module.exports = router;
