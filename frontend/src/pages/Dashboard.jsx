import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Grid, Paper, Typography, Box, Card, CardContent, CircularProgress, Fade } from '@mui/material';
import { 
  FaHardHat, FaCheckCircle, FaExclamationTriangle, FaPauseCircle,
  FaUsers, FaUserCheck, FaUserTimes, FaTruck, FaCubes, FaMoneyBillWave 
} from 'react-icons/fa';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement, RadialLinearScale, Filler
} from 'chart.js';
import { Bar, Doughnut, Line, Radar } from 'react-chartjs-2';
import Swal from 'sweetalert2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement, RadialLinearScale, Filler);

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('https://civi-app.onrender.com/api/dashboard', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        setStats(res.data.data);
      } catch (err) {
        console.error(err);
        Swal.fire('Error', 'Failed to load dashboard data', 'error');
      }
    };
    fetchStats();
  }, []);

  if (!stats) return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
      <CircularProgress size={60} />
    </Box>
  );

  const StatCard = ({ title, value, icon, gradient }) => (
    <Card 
      elevation={3} 
      sx={{ 
        borderRadius: 2, 
        height: '100%', 
        position: 'relative', 
        overflow: 'hidden',
        background: gradient,
        color: 'white',
        transition: 'all 0.2s ease-in-out',
        '&:hover': { transform: 'translateY(-3px)', boxShadow: 6 }
      }}
    >
      <Box sx={{ position: 'absolute', top: -5, right: -10, opacity: 0.2, fontSize: '60px', transform: 'rotate(-15deg)' }}>
        {icon}
      </Box>
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 }, position: 'relative', zIndex: 1 }}>
        <Typography variant="caption" fontWeight="bold" textTransform="uppercase" sx={{ letterSpacing: 0.5, opacity: 0.9, display: 'block', noWrap: true }}>
          {title}
        </Typography>
        <Typography variant="h5" fontWeight="900" sx={{ mt: 0.5, textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );

  // --- Compact Chart Configurations ---
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: 'rgba(17, 24, 39, 0.9)', padding: 8, cornerRadius: 4, displayColors: false }
    },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 10 } } },
      y: { grid: { borderDash: [2, 2], color: '#f3f4f6' }, ticks: { font: { size: 10 } }, beginAtZero: true }
    }
  };

  const projectProgressData = {
    labels: ['Foundation', 'Framing', 'Electrical', 'Plumbing', 'Finishing'],
    datasets: [{ data: [100, 80, 45, 30, 10], backgroundColor: 'rgba(59, 130, 246, 0.85)', borderRadius: 4, barThickness: 16 }]
  };

  const materialConsumptionData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      data: [12, 19, 15, 25, 22, 30], borderColor: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.1)',
      borderWidth: 2, fill: true, tension: 0.4, pointRadius: 2
    }]
  };

  const attendanceData = {
    labels: ['Present', 'Absent'],
    datasets: [{ data: [stats.employees.present, stats.employees.absent], backgroundColor: ['#10b981', '#ef4444'], borderWidth: 0 }]
  };

  const vendorPerformanceData = {
    labels: ['Speed', 'Quality', 'Price', 'Comm', 'Reliable'],
    datasets: [{
      data: [4.2, 4.5, 3.8, 4.0, 4.6], backgroundColor: 'rgba(99, 102, 241, 0.2)', borderColor: '#6366f1', borderWidth: 1, pointRadius: 0
    }]
  };

  return (
    <Fade in={true} timeout={500}>
      <Box sx={{ width: '100%', px: { xs: 1, md: 2 }, py: 2, minHeight: 'calc(100vh - 70px)', display: 'flex', flexDirection: 'column' }}>
        
        {/* Compact Header */}
        <Box mb={2} display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h5" fontWeight="900" color="textPrimary">
            Dashboard Overview
          </Typography>
        </Box>

        {/* --- STATS GRID (Very Compact, 2 Rows of 6 on Desktop) --- */}
        <Grid container spacing={1.5} mb={2}>
          {/* Row 1 */}
          <Grid item xs={6} sm={4} md={3} lg={2}><StatCard title="Total Projects" value={stats.projects.total} icon={<FaHardHat />} gradient="linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)" /></Grid>
          <Grid item xs={6} sm={4} md={3} lg={2}><StatCard title="Running Proj" value={stats.projects.running} icon={<FaPauseCircle />} gradient="linear-gradient(135deg, #064e3b 0%, #10b981 100%)" /></Grid>
          <Grid item xs={6} sm={4} md={3} lg={2}><StatCard title="Completed" value={stats.projects.completed} icon={<FaCheckCircle />} gradient="linear-gradient(135deg, #4c1d95 0%, #8b5cf6 100%)" /></Grid>
          <Grid item xs={6} sm={4} md={3} lg={2}><StatCard title="Delayed" value={stats.projects.delayed} icon={<FaExclamationTriangle />} gradient="linear-gradient(135deg, #7f1d1d 0%, #ef4444 100%)" /></Grid>
          <Grid item xs={6} sm={4} md={3} lg={2}><StatCard title="Total Vendors" value={stats.vendors.total} icon={<FaTruck />} gradient="linear-gradient(135deg, #3730a3 0%, #818cf8 100%)" /></Grid>
          <Grid item xs={6} sm={4} md={3} lg={2}><StatCard title="Total Emp" value={stats.employees.total} icon={<FaUsers />} gradient="linear-gradient(135deg, #7c2d12 0%, #f59e0b 100%)" /></Grid>
          
          {/* Row 2 */}
          <Grid item xs={6} sm={4} md={3} lg={2}><StatCard title="Present Today" value={stats.employees.present} icon={<FaUserCheck />} gradient="linear-gradient(135deg, #065f46 0%, #34d399 100%)" /></Grid>
          <Grid item xs={6} sm={4} md={3} lg={2}><StatCard title="Absent Today" value={stats.employees.absent} icon={<FaUserTimes />} gradient="linear-gradient(135deg, #991b1b 0%, #f87171 100%)" /></Grid>
          <Grid item xs={6} sm={4} md={3} lg={2}><StatCard title="Total Materials" value={stats.materials.total} icon={<FaCubes />} gradient="linear-gradient(135deg, #334155 0%, #64748b 100%)" /></Grid>
          <Grid item xs={6} sm={4} md={3} lg={2}><StatCard title="Pending Mat" value={stats.materials.pending} icon={<FaPauseCircle />} gradient="linear-gradient(135deg, #9a3412 0%, #f97316 100%)" /></Grid>
          <Grid item xs={6} sm={4} md={3} lg={2}><StatCard title="Material Cost" value={`$${stats.materials.cost}`} icon={<FaMoneyBillWave />} gradient="linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)" /></Grid>
          <Grid item xs={6} sm={4} md={3} lg={2}><StatCard title="Monthly Exp" value={`$${stats.expenses.monthly}`} icon={<FaMoneyBillWave />} gradient="linear-gradient(135deg, #831843 0%, #f472b6 100%)" /></Grid>
        </Grid>

        {/* --- CHARTS (Remaining Height) --- */}
        <Grid container spacing={2} sx={{ flexGrow: 1 }}>
          <Grid item xs={12} md={6} lg={3}>
            <Paper elevation={2} sx={{ p: 2, borderRadius: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="subtitle2" fontWeight="700" mb={1} color="textSecondary">Project Progress</Typography>
              <Box sx={{ flexGrow: 1, position: 'relative', minHeight: 180 }}>
                <Bar data={projectProgressData} options={chartOptions} />
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6} lg={3}>
            <Paper elevation={2} sx={{ p: 2, borderRadius: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="subtitle2" fontWeight="700" mb={1} color="textSecondary">Material Usage Trend</Typography>
              <Box sx={{ flexGrow: 1, position: 'relative', minHeight: 180 }}>
                <Line data={materialConsumptionData} options={chartOptions} />
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6} lg={3}>
            <Paper elevation={2} sx={{ p: 2, borderRadius: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="subtitle2" fontWeight="700" mb={1} color="textSecondary">Attendance Overview</Typography>
              <Box sx={{ flexGrow: 1, position: 'relative', minHeight: 180, display: 'flex', justifyContent: 'center' }}>
                <Doughnut data={attendanceData} options={{ ...chartOptions, cutout: '65%' }} />
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6} lg={3}>
            <Paper elevation={2} sx={{ p: 2, borderRadius: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="subtitle2" fontWeight="700" mb={1} color="textSecondary">Vendor Perf Radar</Typography>
              <Box sx={{ flexGrow: 1, position: 'relative', minHeight: 180, display: 'flex', justifyContent: 'center' }}>
                <Radar data={vendorPerformanceData} options={{ ...chartOptions, scales: { r: { min: 0, max: 5, ticks: { display: false } } } }} />
              </Box>
            </Paper>
          </Grid>
        </Grid>

      </Box>
    </Fade>
  );
};

export default Dashboard;
