const { Contractor } = require('../models');
const { Op } = require('sequelize');

exports.getContractors = async (req, res, next) => {
  try {
    const { search, page = 1, limit = 10, sort = 'createdAt', order = 'DESC' } = req.query;
    
    let whereClause = {};
    if (search) {
      whereClause = {
        [Op.or]: [
          { contractorName: { [Op.like]: `%${search}%` } },
          { contractorCode: { [Op.like]: `%${search}%` } },
          { companyName: { [Op.like]: `%${search}%` } }
        ]
      };
    }

    const offset = (page - 1) * limit;

    const contractors = await Contractor.findAndCountAll({
      where: whereClause,
      order: [[sort, order]],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.status(200).json({
      success: true,
      message: 'Contractors fetched successfully',
      data: contractors.rows,
      meta: {
        totalItems: contractors.count,
        totalPages: Math.ceil(contractors.count / limit),
        currentPage: parseInt(page)
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.getContractor = async (req, res, next) => {
  try {
    const contractor = await Contractor.findByPk(req.params.id);
    if (!contractor) {
      return res.status(404).json({ success: false, message: 'Contractor not found' });
    }
    res.status(200).json({ success: true, message: 'Contractor fetched', data: contractor });
  } catch (err) {
    next(err);
  }
};

exports.createContractor = async (req, res, next) => {
  try {
    const existing = await Contractor.findOne({ where: { contractorCode: req.body.contractorCode } });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Contractor code already exists' });
    }

    const contractor = await Contractor.create(req.body);
    res.status(201).json({ success: true, message: 'Contractor created successfully', data: contractor });
  } catch (err) {
    next(err);
  }
};

exports.updateContractor = async (req, res, next) => {
  try {
    let contractor = await Contractor.findByPk(req.params.id);
    if (!contractor) {
      return res.status(404).json({ success: false, message: 'Contractor not found' });
    }

    if (req.body.contractorCode && req.body.contractorCode !== contractor.contractorCode) {
      const existing = await Contractor.findOne({ where: { contractorCode: req.body.contractorCode } });
      if (existing) {
        return res.status(400).json({ success: false, message: 'Contractor code already exists' });
      }
    }

    contractor = await contractor.update(req.body);
    res.status(200).json({ success: true, message: 'Contractor updated successfully', data: contractor });
  } catch (err) {
    next(err);
  }
};

exports.deleteContractor = async (req, res, next) => {
  try {
    const contractor = await Contractor.findByPk(req.params.id);
    if (!contractor) {
      return res.status(404).json({ success: false, message: 'Contractor not found' });
    }
    
    await contractor.destroy();
    res.status(200).json({ success: true, message: 'Contractor deleted successfully', data: [] });
  } catch (err) {
    next(err);
  }
};
