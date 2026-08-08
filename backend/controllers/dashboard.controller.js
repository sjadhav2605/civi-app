const { Employee, Contractor, Attendance, Project, Vendor, Material, Inventory } = require('../models');
const { Op, fn, col } = require('sequelize');

exports.getDashboardStats = async (req, res, next) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    
    // --- Employee Stats ---
    const totalEmployees = await Employee.count({ where: { status: 'Active' } });
    
    const todayAttendance = await Attendance.findAll({
      where: { attendanceDate: today }
    });

    let presentToday = 0;
    let absentToday = 0;

    todayAttendance.forEach(record => {
      if (record.status === 'Present' || record.status === 'Half Day') presentToday++;
      if (record.status === 'Absent' || record.status === 'Leave') absentToday++;
    });

    // --- Project Stats ---
    const totalProjects = await Project.count();
    const runningProjects = await Project.count({ where: { status: 'Running' } });
    const completedProjects = await Project.count({ where: { status: 'Completed' } });
    const delayedProjects = await Project.count({ where: { status: 'Delayed' } });

    // --- Vendor Stats ---
    const totalVendors = await Vendor.count();

    // --- Material & Expense Stats ---
    const totalMaterials = await Material.count();
    
    // Sum of all pending/received materials in inventory
    const inventoryStats = await Inventory.findAll({
      attributes: [
        [fn('SUM', col('quantityReceived')), 'totalReceived'],
        [fn('SUM', col('currentStock')), 'totalPending']
      ],
      raw: true
    });
    
    const pendingMaterials = inventoryStats[0]?.totalPending || 0;
    const receivedMaterials = inventoryStats[0]?.totalReceived || 0;
    
    // Calculate Material Cost (Sum of (Inventory.quantityReceived * Material.pricePerUnit))
    const inventoriesWithCost = await Inventory.findAll({
      include: [{ model: Material, as: 'material', attributes: ['pricePerUnit'] }]
    });
    
    let materialCost = 0;
    inventoriesWithCost.forEach(inv => {
      if (inv.material && inv.material.pricePerUnit) {
        materialCost += (inv.quantityReceived * parseFloat(inv.material.pricePerUnit));
      }
    });

    const monthlyExpense = 0; // Will be implemented when Expenses module is built

    res.status(200).json({
      success: true,
      message: 'Dashboard stats fetched',
      data: {
        projects: {
          total: totalProjects,
          running: runningProjects,
          completed: completedProjects,
          delayed: delayedProjects
        },
        employees: {
          total: totalEmployees,
          present: presentToday,
          absent: absentToday
        },
        vendors: {
          total: totalVendors
        },
        materials: {
          total: totalMaterials,
          pending: pendingMaterials,
          received: receivedMaterials,
          cost: materialCost.toFixed(2)
        },
        expenses: {
          monthly: monthlyExpense
        }
      }
    });
  } catch (err) {
    next(err);
  }
};
