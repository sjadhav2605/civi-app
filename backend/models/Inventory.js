module.exports = (sequelize, DataTypes) => {
  const Inventory = sequelize.define('Inventory', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    projectId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    materialId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    quantityReceived: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    quantityUsed: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    currentStock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    lastUpdated: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'inventories',
    timestamps: true,
    hooks: {
      beforeSave: (inventory) => {
        inventory.currentStock = inventory.quantityReceived - inventory.quantityUsed;
      }
    }
  });

  Inventory.associate = (models) => {
    Inventory.belongsTo(models.Project, { foreignKey: 'projectId', as: 'project' });
    Inventory.belongsTo(models.Material, { foreignKey: 'materialId', as: 'material' });
  };

  return Inventory;
};
