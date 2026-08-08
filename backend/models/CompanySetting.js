module.exports = (sequelize, DataTypes) => {
  const CompanySetting = sequelize.define('CompanySetting', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    companyName: { type: DataTypes.STRING, allowNull: false },
    logo: { type: DataTypes.STRING },
    address: { type: DataTypes.TEXT },
    phone: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING },
    gstNumber: { type: DataTypes.STRING }
  }, { timestamps: true });
  return CompanySetting;
};
