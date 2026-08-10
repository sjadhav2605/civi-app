import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Box, Typography, Button, Paper, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, IconButton, Dialog, DialogTitle, 
  DialogContent, DialogActions, TextField, MenuItem 
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import Swal from 'sweetalert2';

const Materials = () => {
  const [materials, setMaterials] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ itemName: '', category: '', unit: '', pricePerUnit: '', vendorId: '' });

  const fetchMaterials = async () => {
    try {
      const res = await axios.get('https://civi-app.onrender.com/api/materials', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setMaterials(res.data.data);
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'Failed to fetch materials', 'error');
    }
  };

  const fetchVendors = async () => {
    try {
      const res = await axios.get('https://civi-app.onrender.com/api/vendors', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setVendors(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMaterials();
    fetchVendors();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('https://civi-app.onrender.com/api/materials', formData, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      Swal.fire('Success', 'Material item added successfully', 'success');
      setOpen(false);
      setFormData({ itemName: '', category: '', unit: '', pricePerUnit: '', vendorId: '' });
      fetchMaterials();
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'Failed to add material', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await axios.delete(`https://civi-app.onrender.com/api/materials/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        Swal.fire('Deleted', 'Material item deleted', 'success');
        fetchMaterials();
      } catch (err) {
        console.error(err);
        Swal.fire('Error', 'Failed to delete material', 'error');
      }
    }
  };

  return (
    <Box sx={{ width: '100%', p: { xs: 1, sm: 2, md: 3 } }}>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">Vendor Items (Materials)</Typography>
        <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={() => setOpen(true)}>
          Add Item
        </Button>
      </Box>

      <TableContainer component={Paper} elevation={3} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead sx={{ bgcolor: '#f3f4f6' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Item Name</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Category</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Unit</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Price/Unit</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Vendor</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {materials.length === 0 ? (
              <TableRow><TableCell colSpan={6} align="center">No materials found.</TableCell></TableRow>
            ) : (
              materials.map((item) => (
                <TableRow key={item.id} hover>
                  <TableCell>{item.itemName}</TableCell>
                  <TableCell>{item.category || 'N/A'}</TableCell>
                  <TableCell>{item.unit}</TableCell>
                  <TableCell>${item.pricePerUnit}</TableCell>
                  <TableCell>{item.vendor ? item.vendor.vendorName : 'N/A'}</TableCell>
                  <TableCell>
                    <IconButton color="error" onClick={() => handleDelete(item.id)}><DeleteIcon /></IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Vendor Item</DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <TextField fullWidth margin="dense" label="Item Name" name="itemName" value={formData.itemName} onChange={handleChange} required />
            <TextField fullWidth margin="dense" label="Category (e.g. Concrete, Steel)" name="category" value={formData.category} onChange={handleChange} />
            <TextField fullWidth margin="dense" label="Unit (e.g. Tons, Bags, Pieces)" name="unit" value={formData.unit} onChange={handleChange} required />
            <TextField fullWidth margin="dense" label="Price per Unit ($)" name="pricePerUnit" type="number" step="0.01" value={formData.pricePerUnit} onChange={handleChange} required />
            <TextField fullWidth margin="dense" select label="Select Vendor" name="vendorId" value={formData.vendorId} onChange={handleChange} required>
              <MenuItem value=""><em>None</em></MenuItem>
              {vendors.map(v => (
                <MenuItem key={v.id} value={v.id}>{v.vendorName}</MenuItem>
              ))}
            </TextField>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)} color="inherit">Cancel</Button>
            <Button type="submit" variant="contained" color="primary">Add Item</Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Materials;
