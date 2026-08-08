const { check, validationResult } = require('express-validator');

exports.employeeValidator = [
  check('employeeCode', 'Employee Code is required').not().isEmpty(),
  check('employeeName', 'Employee Name is required').not().isEmpty(),
  check('contractorId', 'Contractor ID is required').isNumeric(),
  check('departmentId', 'Department ID is required').isNumeric(),
  check('designationId', 'Designation ID is required').isNumeric()
];

exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array()[0].msg, data: errors.array() });
  }
  next();
};
