const app = require('./app');
const db = require('./models');

const PORT = process.env.PORT || 5000;

// Sync database and start server
db.sequelize.sync({ force: false }).then(async () => {
  console.log('Database synced successfully');

  // Create Default Department if it doesn't exist to prevent foreign key errors from the frontend
  await db.Department.findOrCreate({
    where: { id: 1 },
    defaults: { name: 'General', description: 'General Department' }
  }).catch(err => console.error('Failed to create default department', err));

  // Create Default Designation if it doesn't exist
  await db.Designation.findOrCreate({
    where: { id: 1 },
    defaults: { name: 'Worker', description: 'General Worker' }
  }).catch(err => console.error('Failed to create default designation', err));

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}).catch(err => {
  console.error('Failed to sync database:', err);
});
