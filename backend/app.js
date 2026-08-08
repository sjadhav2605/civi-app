const express = require('express');
const cors = require('cors');
const path = require('path');
const errorHandler = require('./middleware/errorHandler');

// Load env vars
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder for uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Easy setup route
app.get('/api/seed', async (req, res) => {
  try {
    const db = require('./models');
    const bcrypt = require('bcrypt');
    
    await db.sequelize.sync({ force: false });

    // Create Roles
    const [adminRole] = await db.Role.findOrCreate({
      where: { name: 'Admin' },
      defaults: { description: 'Administrator with full access' }
    });

    await db.Role.findOrCreate({
      where: { name: 'HR' },
      defaults: { description: 'Human Resources' }
    });

    await db.Role.findOrCreate({
      where: { name: 'Supervisor' },
      defaults: { description: 'Supervisor' }
    });

    // Create Admin User
    const adminExists = await db.User.findOne({ where: { email: 'admin@example.com' } });
    if (!adminExists) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);

      await db.User.create({
        name: 'Super Admin',
        email: 'admin@example.com',
        password: hashedPassword,
        roleId: adminRole.id,
        status: 'Active'
      });
      return res.json({ success: true, message: "Database seeded successfully! You can now log in with admin@example.com / admin123" });
    } else {
      return res.json({ success: true, message: "Admin user already exists. Try logging in!" });
    }
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message, stack: error.stack });
  }
});

// Routes (to be added)
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/contractors', require('./routes/contractor.routes'));
app.use('/api/employees', require('./routes/employee.routes'));
app.use('/api/attendance', require('./routes/attendance.routes'));
app.use('/api/dashboard', require('./routes/dashboard.routes'));
app.use('/api/reports', require('./routes/report.routes'));

// Phase 1 New Routes
app.use('/api/clients', require('./routes/client.routes'));
app.use('/api/projects', require('./routes/project.routes'));
app.use('/api/vendors', require('./routes/vendor.routes'));

// Phase 4 New Routes
app.use('/api/materials', require('./routes/material.routes'));
app.use('/api/inventory', require('./routes/inventory.routes'));

// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    data: []
  });
});

// Global Error Handler
app.use(errorHandler);

module.exports = app;
