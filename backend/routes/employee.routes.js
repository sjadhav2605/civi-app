const express = require('express');
const { getEmployees, getEmployee, createEmployee, updateEmployee, deleteEmployee } = require('../controllers/employee.controller');
const { protect, authorize } = require('../middleware/auth');
const { employeeValidator, validate } = require('../validators/employee.validator');
const upload = require('../utils/fileUpload');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getEmployees)
  .post(authorize('Admin', 'HR'), upload.single('photo'), employeeValidator, validate, createEmployee);

router.route('/:id')
  .get(getEmployee)
  .put(authorize('Admin', 'HR'), upload.single('photo'), employeeValidator, validate, updateEmployee)
  .delete(authorize('Admin'), deleteEmployee);

module.exports = router;
