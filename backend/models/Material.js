module.exports = (sequelize, DataTypes) => {
  const Material = sequelize.define('Material', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    itemName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    category: {
      type: DataTypes.STRING,
      allowNull: true
    },
    unit: {
      type: DataTypes.STRING,
      allowNull: false
    },
    pricePerUnit: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    vendorId: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  }, {
    tableName: 'materials',
    timestamps: true
  });

  Material.associate = (models) => {
    Material.belongsTo(models.Vendor, { foreignKey: 'vendorId', as: 'vendor' });
    Material.hasMany(models.Inventory, { foreignKey: 'materialId', as: 'inventories' });
  };

  return Material;
};
