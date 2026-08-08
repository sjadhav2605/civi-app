const { Material, Vendor } = require('../models');

exports.getAllMaterials = async (req, res, next) => {
  try {
    const materials = await Material.findAll({
      include: [{ model: Vendor, as: 'vendor', attributes: ['vendorName'] }]
    });
    res.status(200).json({ success: true, data: materials });
  } catch (err) {
    next(err);
  }
};

exports.createMaterial = async (req, res, next) => {
  try {
    const material = await Material.create(req.body);
    res.status(201).json({ success: true, data: material });
  } catch (err) {
    next(err);
  }
};

exports.updateMaterial = async (req, res, next) => {
  try {
    const material = await Material.findByPk(req.params.id);
    if (!material) {
      return res.status(404).json({ success: false, message: 'Material not found' });
    }
    await material.update(req.body);
    res.status(200).json({ success: true, data: material });
  } catch (err) {
    next(err);
  }
};

exports.deleteMaterial = async (req, res, next) => {
  try {
    const material = await Material.findByPk(req.params.id);
    if (!material) {
      return res.status(404).json({ success: false, message: 'Material not found' });
    }
    await material.destroy();
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    next(err);
  }
};
