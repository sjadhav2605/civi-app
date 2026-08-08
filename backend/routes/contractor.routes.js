const express = require('express');
const { getContractors, getContractor, createContractor, updateContractor, deleteContractor } = require('../controllers/contractor.controller');
const { protect, authorize } = require('../middleware/auth');
const { contractorValidator, validate } = require('../validators/contractor.validator');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getContractors)
  .post(authorize('Admin', 'HR'), contractorValidator, validate, createContractor);

router.route('/:id')
  .get(getContractor)
  .put(authorize('Admin', 'HR'), contractorValidator, validate, updateContractor)
  .delete(authorize('Admin'), deleteContractor);

module.exports = router;
