const { Inventory, Material, Project } = require('../models');

exports.getAllInventory = async (req, res, next) => {
  try {
    const inventories = await Inventory.findAll({
      include: [
        { model: Material, as: 'material', attributes: ['itemName', 'unit', 'pricePerUnit'] },
        { model: Project, as: 'project', attributes: ['projectName'] }
      ]
    });
    res.status(200).json({ success: true, data: inventories });
  } catch (err) {
    next(err);
  }
};

exports.addInventory = async (req, res, next) => {
  try {
    const { projectId, materialId, quantityReceived } = req.body;
    
    // Check if entry exists for this project and material
    let inventory = await Inventory.findOne({ where: { projectId, materialId } });
    
    if (inventory) {
      inventory.quantityReceived += Number(quantityReceived);
      await inventory.save();
    } else {
      inventory = await Inventory.create({ projectId, materialId, quantityReceived, quantityUsed: 0 });
    }
    
    res.status(201).json({ success: true, data: inventory });
  } catch (err) {
    next(err);
  }
};

exports.useInventory = async (req, res, next) => {
  try {
    const { projectId, materialId, quantityUsed } = req.body;
    
    let inventory = await Inventory.findOne({ where: { projectId, materialId } });
    
    if (!inventory) {
      return res.status(404).json({ success: false, message: 'Inventory record not found for this project.' });
    }
    
    if (inventory.currentStock < quantityUsed) {
      return res.status(400).json({ success: false, message: 'Insufficient stock!' });
    }
    
    inventory.quantityUsed += Number(quantityUsed);
    await inventory.save();
    
    res.status(200).json({ success: true, data: inventory });
  } catch (err) {
    next(err);
  }
};
