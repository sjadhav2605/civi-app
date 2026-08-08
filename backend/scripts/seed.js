const db = require('../models');
const bcrypt = require('bcrypt');
require('dotenv').config({ path: '../.env' });

async function seed() {
  try {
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

    // Create Default Department
    await db.Department.findOrCreate({
      where: { id: 1 },
      defaults: { name: 'General', description: 'General Department' }
    });

    // Create Default Designation
    await db.Designation.findOrCreate({
      where: { id: 1 },
      defaults: { name: 'Worker', description: 'General Worker' }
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
        roleId: adminRole.id
      });
      console.log('Admin user created: admin@example.com / admin123');
    } else {
      console.log('Admin user already exists');
    }

    console.log('Database seeding completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();
