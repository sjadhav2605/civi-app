const { Employee, Contractor, Department, Designation } = require('../models');
const { Op } = require('sequelize');

exports.getEmployees = async (req, res, next) => {
  try {
    const { search, page = 1, limit = 10, sort = 'createdAt', order = 'DESC', contractorId, departmentId } = req.query;
    
    let whereClause = {};
    if (search) {
      whereClause = {
        [Op.or]: [
          { employeeName: { [Op.like]: `%${search}%` } },
          { employeeCode: { [Op.like]: `%${search}%` } }
        ]
      };
    }
    if (contractorId) whereClause.contractorId = contractorId;
    if (departmentId) whereClause.departmentId = departmentId;

    const offset = (page - 1) * limit;

    const employees = await Employee.findAndCountAll({
      where: whereClause,
      include: [
        { model: Contractor, as: 'contractor', attributes: ['contractorName'] },
        { model: Department, as: 'department', attributes: ['name'] },
        { model: Designation, as: 'designation', attributes: ['name'] }
      ],
      order: [[sort, order]],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.status(200).json({
      success: true,
      message: 'Employees fetched successfully',
      data: employees.rows,
      meta: {
        totalItems: employees.count,
        totalPages: Math.ceil(employees.count / limit),
        currentPage: parseInt(page)
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.getEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByPk(req.params.id, {
      include: [
        { model: Contractor, as: 'contractor' },
        { model: Department, as: 'department' },
        { model: Designation, as: 'designation' }
      ]
    });
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }
    res.status(200).json({ success: true, message: 'Employee fetched', data: employee });
  } catch (err) {
    next(err);
  }
};

exports.createEmployee = async (req, res, next) => {
  try {
    const existing = await Employee.findOne({ where: { employeeCode: req.body.employeeCode } });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Employee code already exists' });
    }

    const data = { ...req.body };
    if (req.file) {
      data.photo = `/uploads/${req.file.filename}`;
    }

    const employee = await Employee.create(data);
    res.status(201).json({ success: true, message: 'Employee created successfully', data: employee });
  } catch (err) {
    next(err);
  }
};

exports.updateEmployee = async (req, res, next) => {
  try {
    let employee = await Employee.findByPk(req.params.id);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }

    if (req.body.employeeCode && req.body.employeeCode !== employee.employeeCode) {
      const existing = await Employee.findOne({ where: { employeeCode: req.body.employeeCode } });
      if (existing) {
        return res.status(400).json({ success: false, message: 'Employee code already exists' });
      }
    }

    const data = { ...req.body };
    if (req.file) {
      data.photo = `/uploads/${req.file.filename}`;
    }

    employee = await employee.update(data);
    res.status(200).json({ success: true, message: 'Employee updated successfully', data: employee });
  } catch (err) {
    next(err);
  }
};

exports.deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByPk(req.params.id);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }
    
    await employee.destroy();
    res.status(200).json({ success: true, message: 'Employee deleted successfully', data: [] });
  } catch (err) {
    next(err);
  }
};
