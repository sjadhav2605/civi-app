const express = require('express');
const { getDailyReport, getMonthlyReport, exportExcel, exportPdf } = require('../controllers/report.controller');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.get('/daily', getDailyReport);
router.get('/monthly', getMonthlyReport);
router.get('/export/excel', exportExcel);
router.get('/export/pdf', exportPdf);

module.exports = router;
