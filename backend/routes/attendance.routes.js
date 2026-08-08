const express = require('express');
const { markAttendance, getAttendance, updateAttendance, deleteAttendance } = require('../controllers/attendance.controller');
const { protect, authorize } = require('../middleware/auth');
const { attendanceValidator, validate } = require('../validators/attendance.validator');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getAttendance)
  .post(authorize('Admin', 'HR', 'Supervisor'), attendanceValidator, validate, markAttendance);

router.route('/:id')
  .put(authorize('Admin', 'HR'), attendanceValidator, validate, updateAttendance)
  .delete(authorize('Admin'), deleteAttendance);

module.exports = router;
