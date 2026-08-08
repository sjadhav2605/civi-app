module.exports = (sequelize, DataTypes) => {
  const Employee = sequelize.define('Employee', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeCode: { type: DataTypes.STRING, allowNull: false, unique: true },
    photo: { type: DataTypes.STRING },
    employeeName: { type: DataTypes.STRING, allowNull: false },
    contractorId: { type: DataTypes.INTEGER, allowNull: false },
    departmentId: { type: DataTypes.INTEGER, allowNull: false },
    designationId: { type: DataTypes.INTEGER, allowNull: false },
    joiningDate: { type: DataTypes.DATEONLY },
    dateOfBirth: { type: DataTypes.DATEONLY },
    gender: { type: DataTypes.ENUM('Male', 'Female', 'Other') },
    salary: { type: DataTypes.DECIMAL(10, 2) },
    mobile: { type: DataTypes.STRING },
    emergencyContact: { type: DataTypes.STRING },
    address: { type: DataTypes.TEXT },
    aadharNumber: { type: DataTypes.STRING },
    panNumber: { type: DataTypes.STRING },
    bankDetails: { type: DataTypes.TEXT },
    status: { type: DataTypes.ENUM('Active', 'Inactive', 'Terminated'), defaultValue: 'Active' }
  }, { timestamps: true });

  Employee.associate = function(models) {
    Employee.belongsTo(models.Contractor, { foreignKey: 'contractorId', as: 'contractor' });
    Employee.belongsTo(models.Department, { foreignKey: 'departmentId', as: 'department' });
    Employee.belongsTo(models.Designation, { foreignKey: 'designationId', as: 'designation' });
    Employee.hasMany(models.Attendance, { foreignKey: 'employeeId', as: 'attendanceRecords' });
  };
  return Employee;
};
