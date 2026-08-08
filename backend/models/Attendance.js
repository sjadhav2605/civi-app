module.exports = (sequelize, DataTypes) => {
  const Attendance = sequelize.define('Attendance', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    attendanceDate: { type: DataTypes.DATEONLY, allowNull: false },
    status: { type: DataTypes.ENUM('Present', 'Absent', 'Leave', 'Half Day', 'Holiday'), allowNull: false },
    inTime: { type: DataTypes.TIME },
    outTime: { type: DataTypes.TIME },
    workingHours: { type: DataTypes.DECIMAL(5, 2) },
    overtime: { type: DataTypes.DECIMAL(5, 2) },
    remarks: { type: DataTypes.STRING }
  }, { timestamps: true });

  Attendance.associate = function(models) {
    Attendance.belongsTo(models.Employee, { foreignKey: 'employeeId', as: 'employee' });
  };
  return Attendance;
};
