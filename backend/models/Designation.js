module.exports = (sequelize, DataTypes) => {
  const Designation = sequelize.define('Designation', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
    description: { type: DataTypes.STRING }
  }, { timestamps: true });

  Designation.associate = function(models) {
    Designation.hasMany(models.Employee, { foreignKey: 'designationId', as: 'employees' });
  };
  return Designation;
};
