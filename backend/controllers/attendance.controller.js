const { Attendance, Employee, Contractor } = require('../models');
const { Op } = require('sequelize');

exports.markAttendance = async (req, res, next) => {
  try {
    const { employeeId, attendanceDate, status, inTime, outTime, workingHours, overtime, remarks } = req.body;

    const existing = await Attendance.findOne({
      where: { employeeId, attendanceDate }
    });

    if (existing) {
      return res.status(400).json({ success: false, message: 'Attendance already marked for this date' });
    }

    const attendance = await Attendance.create({
      employeeId, attendanceDate, status, inTime, outTime, workingHours, overtime, remarks
    });

    res.status(201).json({ success: true, message: 'Attendance marked successfully', data: attendance });
  } catch (err) {
    next(err);
  }
};

exports.getAttendance = async (req, res, next) => {
  try {
    const { date, month, year, contractorId, employeeId, status, page = 1, limit = 10 } = req.query;
    
    let whereClause = {};
    let employeeWhere = {};

    if (date) whereClause.attendanceDate = date;
    if (month && year) {
      whereClause.attendanceDate = {
        [Op.between]: [`${year}-${month}-01`, `${year}-${month}-31`]
      };
    }
    if (status) whereClause.status = status;
    if (employeeId) whereClause.employeeId = employeeId;
    if (contractorId) employeeWhere.contractorId = contractorId;

    const offset = (page - 1) * limit;

    const records = await Attendance.findAndCountAll({
      where: whereClause,
      include: [
        { 
          model: Employee, 
          as: 'employee', 
          where: Object.keys(employeeWhere).length ? employeeWhere : undefined,
          include: [{ model: Contractor, as: 'contractor', attributes: ['contractorName'] }]
        }
      ],
      order: [['attendanceDate', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.status(200).json({
      success: true,
      message: 'Attendance records fetched',
      data: records.rows,
      meta: {
        totalItems: records.count,
        totalPages: Math.ceil(records.count / limit),
        currentPage: parseInt(page)
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.updateAttendance = async (req, res, next) => {
  try {
    let attendance = await Attendance.findByPk(req.params.id);
    if (!attendance) {
      return res.status(404).json({ success: false, message: 'Attendance record not found' });
    }

    attendance = await attendance.update(req.body);
    res.status(200).json({ success: true, message: 'Attendance updated', data: attendance });
  } catch (err) {
    next(err);
  }
};

exports.deleteAttendance = async (req, res, next) => {
  try {
    const attendance = await Attendance.findByPk(req.params.id);
    if (!attendance) {
      return res.status(404).json({ success: false, message: 'Attendance record not found' });
    }
    
    await attendance.destroy();
    res.status(200).json({ success: true, message: 'Attendance deleted', data: [] });
  } catch (err) {
    next(err);
  }
};
