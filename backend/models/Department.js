module.exports = (sequelize, DataTypes) => {
  const Department = sequelize.define('Department', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
    description: { type: DataTypes.STRING }
  }, { timestamps: true });

  Department.associate = function(models) {
    Department.hasMany(models.Employee, { foreignKey: 'departmentId', as: 'employees' });
  };
  return Department;
};
