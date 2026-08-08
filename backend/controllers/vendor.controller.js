const db = require('../models');

exports.getAllVendors = async (req, res) => {
  try {
    const vendors = await db.Vendor.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, data: vendors });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.getVendorById = async (req, res) => {
  try {
    const vendor = await db.Vendor.findByPk(req.params.id);
    if (!vendor) {
      return res.status(404).json({ success: false, message: 'Vendor not found' });
    }
    res.json({ success: true, data: vendor });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.createVendor = async (req, res) => {
  try {
    const vendor = await db.Vendor.create(req.body);
    res.status(201).json({ success: true, data: vendor, message: 'Vendor created successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Error creating vendor', error: error.message });
  }
};

exports.updateVendor = async (req, res) => {
  try {
    const vendor = await db.Vendor.findByPk(req.params.id);
    if (!vendor) {
      return res.status(404).json({ success: false, message: 'Vendor not found' });
    }
    await vendor.update(req.body);
    res.json({ success: true, data: vendor, message: 'Vendor updated successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Error updating vendor', error: error.message });
  }
};

exports.deleteVendor = async (req, res) => {
  try {
    const vendor = await db.Vendor.findByPk(req.params.id);
    if (!vendor) {
      return res.status(404).json({ success: false, message: 'Vendor not found' });
    }
    await vendor.destroy();
    res.json({ success: true, message: 'Vendor deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
