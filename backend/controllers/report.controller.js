const { Employee, Contractor, Attendance, Department, Designation } = require('../models');
const { Op } = require('sequelize');
const exceljs = require('exceljs');
const PDFDocument = require('pdfkit');

exports.getDailyReport = async (req, res, next) => {
  try {
    const { date = new Date().toISOString().split('T')[0] } = req.query;
    
    const records = await Attendance.findAll({
      where: { attendanceDate: date },
      include: [
        { 
          model: Employee, 
          as: 'employee',
          include: [{ model: Contractor, as: 'contractor' }]
        }
      ]
    });

    res.status(200).json({ success: true, data: records });
  } catch (err) {
    next(err);
  }
};

exports.getMonthlyReport = async (req, res, next) => {
  try {
    const { month, year } = req.query;
    if (!month || !year) {
      return res.status(400).json({ success: false, message: 'Month and year required' });
    }

    const records = await Attendance.findAll({
      where: {
        attendanceDate: {
          [Op.between]: [`${year}-${month}-01`, `${year}-${month}-31`]
        }
      },
      include: [
        { 
          model: Employee, 
          as: 'employee',
          include: [{ model: Contractor, as: 'contractor' }]
        }
      ]
    });

    res.status(200).json({ success: true, data: records });
  } catch (err) {
    next(err);
  }
};

exports.exportExcel = async (req, res, next) => {
  try {
    const { type, month, year, date } = req.query;
    
    let records = [];
    if (type === 'daily' && date) {
      records = await Attendance.findAll({
        where: { attendanceDate: date },
        include: [{ model: Employee, as: 'employee', include: [{ model: Contractor, as: 'contractor' }] }]
      });
    } else if (type === 'monthly' && month && year) {
      records = await Attendance.findAll({
        where: {
          attendanceDate: {
            [Op.between]: [`${year}-${month}-01`, `${year}-${month}-31`]
          }
        },
        include: [{ model: Employee, as: 'employee', include: [{ model: Contractor, as: 'contractor' }] }]
      });
    }

    const workbook = new exceljs.Workbook();
    const sheet = workbook.addWorksheet('Report');

    sheet.columns = [
      { header: 'Date', key: 'attendanceDate', width: 15 },
      { header: 'Employee Code', key: 'empCode', width: 20 },
      { header: 'Employee Name', key: 'empName', width: 30 },
      { header: 'Contractor', key: 'contractor', width: 30 },
      { header: 'Status', key: 'status', width: 15 },
      { header: 'In Time', key: 'inTime', width: 15 },
      { header: 'Out Time', key: 'outTime', width: 15 }
    ];

    records.forEach(r => {
      sheet.addRow({
        attendanceDate: r.attendanceDate,
        empCode: r.employee.employeeCode,
        empName: r.employee.employeeName,
        contractor: r.employee.contractor.contractorName,
        status: r.status,
        inTime: r.inTime,
        outTime: r.outTime
      });
    });

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=' + `report_${Date.now()}.xlsx`);

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    next(err);
  }
};

exports.exportPdf = async (req, res, next) => {
  try {
    const { type, month, year, date } = req.query;
    
    let records = [];
    if (type === 'daily' && date) {
      records = await Attendance.findAll({
        where: { attendanceDate: date },
        include: [{ model: Employee, as: 'employee', include: [{ model: Contractor, as: 'contractor' }] }]
      });
    } else if (type === 'monthly' && month && year) {
      records = await Attendance.findAll({
        where: {
          attendanceDate: {
            [Op.between]: [`${year}-${month}-01`, `${year}-${month}-31`]
          }
        },
        include: [{ model: Employee, as: 'employee', include: [{ model: Contractor, as: 'contractor' }] }]
      });
    }

    const doc = new PDFDocument();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=' + `report_${Date.now()}.pdf`);
    doc.pipe(res);

    doc.fontSize(16).text('Attendance Report', { align: 'center' });
    doc.moveDown();

    records.forEach(r => {
      doc.fontSize(12).text(`Date: ${r.attendanceDate} | Employee: ${r.employee.employeeName} (${r.employee.employeeCode}) | Status: ${r.status}`);
      doc.moveDown(0.5);
    });

    doc.end();
  } catch (err) {
    next(err);
  }
};
