const { check, validationResult } = require('express-validator');

exports.attendanceValidator = [
  check('employeeId', 'Employee ID is required').isNumeric(),
  check('attendanceDate', 'Attendance Date is required').isDate(),
  check('status', 'Valid status is required').isIn(['Present', 'Absent', 'Leave', 'Half Day', 'Holiday'])
];

exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array()[0].msg, data: errors.array() });
  }
  next();
};
