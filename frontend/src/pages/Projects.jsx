import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container, Typography, Button, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, IconButton, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, Grid, MenuItem, Box, Chip
} from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon, Add as AddIcon } from '@mui/icons-material';
import Swal from 'sweetalert2';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  
  const [formData, setFormData] = useState({
    projectName: '',
    projectCode: '',
    clientId: '',
    siteCode: '',
    poNumber: '',
    startDate: '',
    endDate: '',
    budget: '',
    status: 'Running',
    description: ''
  });

  const loadProjects = async () => {
    try {
      const res = await axios.get('https://civi-app.onrender.com/api/projects', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setProjects(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadClients = async () => {
    try {
      const res = await axios.get('https://civi-app.onrender.com/api/clients', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setClients(res.data.data.filter(c => c.status === 'Active'));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadProjects();
    loadClients();
  }, []);

  const handleOpen = (project = null) => {
    if (project) {
      setFormData({
        ...project,
        clientId: project.clientId || '',
        startDate: project.startDate ? project.startDate.split('T')[0] : '',
        endDate: project.endDate ? project.endDate.split('T')[0] : ''
      });
      setEditMode(true);
      setCurrentId(project.id);
    } else {
      setFormData({
        projectName: '', projectCode: '', clientId: '', siteCode: '',
        poNumber: '', startDate: '', endDate: '', budget: '', status: 'Running', description: ''
      });
      setEditMode(false);
      setCurrentId(null);
    }
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const dataToSubmit = { ...formData };
      if (!dataToSubmit.clientId) dataToSubmit.clientId = null;

      if (editMode) {
        await axios.put(`https://civi-app.onrender.com/api/projects/${currentId}`, dataToSubmit, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        Swal.fire('Updated!', 'Project has been updated.', 'success');
      } else {
        await axios.post('https://civi-app.onrender.com/api/projects', dataToSubmit, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        Swal.fire('Added!', 'New project has been added.', 'success');
      }
      handleClose();
      loadProjects();
    } catch (error) {
      Swal.fire('Error', error.response?.data?.message || 'Something went wrong', 'error');
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`https://civi-app.onrender.com/api/projects/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        Swal.fire('Deleted!', 'Project has been deleted.', 'success');
        loadProjects();
      } catch (error) {
        Swal.fire('Error', 'Failed to delete project', 'error');
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Running': return 'primary';
      case 'Completed': return 'success';
      case 'Delayed': return 'error';
      case 'On Hold': return 'warning';
      default: return 'default';
    }
  };

  return (
    <Container maxWidth="xl" sx={{ mt: { xs: 2, sm: 4 }, mb: { xs: 2, sm: 4 } }}>
      <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} gap={2} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} mb={3}>
        <Typography variant="h4" component="h2" fontWeight="bold">
          Projects
        </Typography>
        <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={() => handleOpen()}>
          Add Project
        </Button>
      </Box>

      <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
        <Table sx={{ minWidth: 850 }} aria-label="projects table">
          <TableHead sx={{ backgroundColor: '#f8f9fa' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Code</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Project Name</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Client</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Start Date</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>End Date</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
              <TableCell align="right" sx={{ fontWeight: 'bold' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {projects.map((project) => (
              <TableRow key={project.id} hover>
                <TableCell>{project.projectCode}</TableCell>
                <TableCell>{project.projectName}</TableCell>
                <TableCell>{project.client?.clientName || 'N/A'}</TableCell>
                <TableCell>{project.startDate}</TableCell>
                <TableCell>{project.endDate}</TableCell>
                <TableCell>
                  <Chip label={project.status} color={getStatusColor(project.status)} size="small" />
                </TableCell>
                <TableCell align="right">
                  <IconButton color="primary" onClick={() => handleOpen(project)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(project.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {projects.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
                  <Typography variant="body1" color="textSecondary">No projects found.</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>{editMode ? 'Edit Project' : 'Add New Project'}</DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent dividers>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={8}>
                <TextField fullWidth label="Project Name" name="projectName" value={formData.projectName} onChange={handleChange} required />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField fullWidth label="Project Code" name="projectCode" value={formData.projectCode} onChange={handleChange} />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField fullWidth select label="Client" name="clientId" value={formData.clientId} onChange={handleChange}>
                  <MenuItem value=""><em>None</em></MenuItem>
                  {clients.map(c => (
                    <MenuItem key={c.id} value={c.id}>{c.clientName}</MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Site Code" name="siteCode" value={formData.siteCode} onChange={handleChange} />
              </Grid>

              <Grid item xs={12} sm={4}>
                <TextField fullWidth type="date" label="Start Date" name="startDate" value={formData.startDate} onChange={handleChange} InputLabelProps={{ shrink: true }} />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField fullWidth type="date" label="End Date" name="endDate" value={formData.endDate} onChange={handleChange} InputLabelProps={{ shrink: true }} />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField fullWidth select label="Status" name="status" value={formData.status} onChange={handleChange}>
                  <MenuItem value="Running">Running</MenuItem>
                  <MenuItem value="Completed">Completed</MenuItem>
                  <MenuItem value="Delayed">Delayed</MenuItem>
                  <MenuItem value="On Hold">On Hold</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Budget" type="number" name="budget" value={formData.budget} onChange={handleChange} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="PO Number" name="poNumber" value={formData.poNumber} onChange={handleChange} />
              </Grid>

              <Grid item xs={12}>
                <TextField fullWidth label="Description" name="description" value={formData.description} onChange={handleChange} multiline rows={3} />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose} color="inherit">Cancel</Button>
            <Button type="submit" variant="contained" color="primary">{editMode ? 'Update' : 'Save'}</Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
};

export default Projects;
