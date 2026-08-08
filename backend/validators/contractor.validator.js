const { check, validationResult } = require('express-validator');

exports.contractorValidator = [
  check('contractorCode', 'Contractor Code is required').not().isEmpty(),
  check('contractorName', 'Contractor Name is required').not().isEmpty()
];

exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array()[0].msg, data: errors.array() });
  }
  next();
};
