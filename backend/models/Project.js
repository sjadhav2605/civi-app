module.exports = (sequelize, DataTypes) => {
  const Project = sequelize.define('Project', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    projectName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    projectCode: {
      type: DataTypes.STRING,
      allowNull: true
    },
    siteCode: {
      type: DataTypes.STRING,
      allowNull: true
    },
    poNumber: {
      type: DataTypes.STRING,
      allowNull: true
    },
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    endDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    budget: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('Running', 'Completed', 'Delayed', 'On Hold'),
      defaultValue: 'Running'
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'projects',
    timestamps: true
  });

  Project.associate = function(models) {
    Project.belongsTo(models.Client, { foreignKey: 'clientId', as: 'client' });
    Project.hasMany(models.Inventory, { foreignKey: 'projectId', as: 'inventories' });
  };

  return Project;
};
