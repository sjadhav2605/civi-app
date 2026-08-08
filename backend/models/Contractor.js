module.exports = (sequelize, DataTypes) => {
  const Contractor = sequelize.define('Contractor', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    contractorCode: { type: DataTypes.STRING, allowNull: false, unique: true },
    contractorName: { type: DataTypes.STRING, allowNull: false },
    companyName: { type: DataTypes.STRING },
    ownerName: { type: DataTypes.STRING },
    gstNumber: { type: DataTypes.STRING },
    panNumber: { type: DataTypes.STRING },
    mobileNumber: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING },
    address: { type: DataTypes.TEXT },
    status: { type: DataTypes.ENUM('Active', 'Inactive'), defaultValue: 'Active' }
  }, { timestamps: true });

  Contractor.associate = function(models) {
    Contractor.hasMany(models.Employee, { foreignKey: 'contractorId', as: 'employees' });
  };
  return Contractor;
};
