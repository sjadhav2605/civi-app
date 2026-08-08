import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Box, Typography, Button, Paper, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Dialog, DialogTitle, 
  DialogContent, DialogActions, TextField, MenuItem, Chip 
} from '@mui/material';
import { Add as AddIcon, Remove as RemoveIcon } from '@mui/icons-material';
import Swal from 'sweetalert2';

const Inventory = () => {
  const [inventories, setInventories] = useState([]);
  const [projects, setProjects] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [openAdd, setOpenAdd] = useState(false);
  const [openUse, setOpenUse] = useState(false);
  
  const [formData, setFormData] = useState({ projectId: '', materialId: '', quantity: '' });

  const fetchData = async () => {
    try {
      const headers = { Authorization: `Bearer ${localStorage.getItem('token')}` };
      const [invRes, projRes, matRes] = await Promise.all([
        axios.get('https://civi-app.onrender.com/api/inventory', { headers }),
        axios.get('https://civi-app.onrender.com/api/projects', { headers }),
        axios.get('https://civi-app.onrender.com/api/materials', { headers })
      ]);
      setInventories(invRes.data.data);
      setProjects(projRes.data.data);
      setMaterials(matRes.data.data);
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'Failed to fetch inventory data', 'error');
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleAction = async (type) => {
    try {
      const payload = { 
        projectId: formData.projectId, 
        materialId: formData.materialId 
      };
      
      if (type === 'add') payload.quantityReceived = formData.quantity;
      if (type === 'use') payload.quantityUsed = formData.quantity;

      await axios.post(`https://civi-app.onrender.com/api/inventory/${type}`, payload, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      
      Swal.fire('Success', `Stock ${type === 'add' ? 'Received' : 'Used'} Successfully!`, 'success');
      setOpenAdd(false);
      setOpenUse(false);
      setFormData({ projectId: '', materialId: '', quantity: '' });
      fetchData();
    } catch (err) {
      console.error(err);
      Swal.fire('Error', err.response?.data?.message || `Failed to ${type} stock`, 'error');
    }
  };

  return (
    <Box sx={{ width: '100%', p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">Site Inventory Stock</Typography>
        <Box>
          <Button variant="contained" color="success" startIcon={<AddIcon />} sx={{ mr: 2 }} onClick={() => setOpenAdd(true)}>
            Receive Stock
          </Button>
          <Button variant="contained" color="warning" startIcon={<RemoveIcon />} onClick={() => setOpenUse(true)}>
            Use Stock
          </Button>
        </Box>
      </Box>

      <TableContainer component={Paper} elevation={3} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead sx={{ bgcolor: '#f3f4f6' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Project Name</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Material Item</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Total Received</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Total Used</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Current Stock</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {inventories.length === 0 ? (
              <TableRow><TableCell colSpan={6} align="center">No inventory records found.</TableCell></TableRow>
            ) : (
              inventories.map((inv) => (
                <TableRow key={inv.id} hover>
                  <TableCell>{inv.project ? inv.project.projectName : 'N/A'}</TableCell>
                  <TableCell>{inv.material ? inv.material.itemName : 'N/A'}</TableCell>
                  <TableCell>{inv.quantityReceived} {inv.material?.unit}</TableCell>
                  <TableCell>{inv.quantityUsed} {inv.material?.unit}</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: '#1f2937' }}>
                    {inv.currentStock} {inv.material?.unit}
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={inv.currentStock > 10 ? 'In Stock' : (inv.currentStock > 0 ? 'Low Stock' : 'Out of Stock')} 
                      color={inv.currentStock > 10 ? 'success' : (inv.currentStock > 0 ? 'warning' : 'error')}
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Reusable Form Dialog for Add/Use */}
      <Dialog open={openAdd || openUse} onClose={() => { setOpenAdd(false); setOpenUse(false); }} maxWidth="sm" fullWidth>
        <DialogTitle>{openAdd ? 'Receive New Stock' : 'Use Existing Stock'}</DialogTitle>
        <form onSubmit={(e) => { e.preventDefault(); handleAction(openAdd ? 'add' : 'use'); }}>
          <DialogContent>
            <TextField fullWidth margin="dense" select label="Select Project" name="projectId" value={formData.projectId} onChange={handleChange} required>
              <MenuItem value=""><em>None</em></MenuItem>
              {projects.map(p => <MenuItem key={p.id} value={p.id}>{p.projectName}</MenuItem>)}
            </TextField>
            <TextField fullWidth margin="dense" select label="Select Material" name="materialId" value={formData.materialId} onChange={handleChange} required>
              <MenuItem value=""><em>None</em></MenuItem>
              {materials.map(m => <MenuItem key={m.id} value={m.id}>{m.itemName} ({m.unit})</MenuItem>)}
            </TextField>
            <TextField fullWidth margin="dense" label={openAdd ? 'Quantity Received' : 'Quantity Used'} name="quantity" type="number" value={formData.quantity} onChange={handleChange} required />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => { setOpenAdd(false); setOpenUse(false); }} color="inherit">Cancel</Button>
            <Button type="submit" variant="contained" color={openAdd ? 'success' : 'warning'}>Submit</Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Inventory;
