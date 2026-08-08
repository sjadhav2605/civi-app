const db = require('../models');

exports.getAllClients = async (req, res) => {
  try {
    const clients = await db.Client.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, data: clients });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.getClientById = async (req, res) => {
  try {
    const client = await db.Client.findByPk(req.params.id);
    if (!client) {
      return res.status(404).json({ success: false, message: 'Client not found' });
    }
    res.json({ success: true, data: client });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.createClient = async (req, res) => {
  try {
    const client = await db.Client.create(req.body);
    res.status(201).json({ success: true, data: client, message: 'Client created successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Error creating client', error: error.message });
  }
};

exports.updateClient = async (req, res) => {
  try {
    const client = await db.Client.findByPk(req.params.id);
    if (!client) {
      return res.status(404).json({ success: false, message: 'Client not found' });
    }
    await client.update(req.body);
    res.json({ success: true, data: client, message: 'Client updated successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Error updating client', error: error.message });
  }
};

exports.deleteClient = async (req, res) => {
  try {
    const client = await db.Client.findByPk(req.params.id);
    if (!client) {
      return res.status(404).json({ success: false, message: 'Client not found' });
    }
    await client.destroy();
    res.json({ success: true, message: 'Client deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
