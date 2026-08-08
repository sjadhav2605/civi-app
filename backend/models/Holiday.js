module.exports = (sequelize, DataTypes) => {
  const Holiday = sequelize.define('Holiday', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    holidayName: { type: DataTypes.STRING, allowNull: false },
    holidayDate: { type: DataTypes.DATEONLY, allowNull: false },
    description: { type: DataTypes.STRING }
  }, { timestamps: true });
  return Holiday;
};
