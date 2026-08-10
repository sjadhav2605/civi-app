import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container, Typography, Button, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, IconButton, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, Grid, Box, Rating
} from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon, Add as AddIcon } from '@mui/icons-material';
import Swal from 'sweetalert2';

const Vendors = () => {
  const [vendors, setVendors] = useState([]);
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  
  const [formData, setFormData] = useState({
    vendorName: '',
    phone: '',
    email: '',
    address: '',
    gstNumber: '',
    rating: 0
  });

  const loadVendors = async () => {
    try {
      const res = await axios.get('https://civi-app.onrender.com/api/vendors', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setVendors(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadVendors();
  }, []);

  const handleOpen = (vendor = null) => {
    if (vendor) {
      setFormData({
        vendorName: vendor.vendorName || '',
        phone: vendor.phone || '',
        email: vendor.email || '',
        address: vendor.address || '',
        gstNumber: vendor.gstNumber || '',
        rating: vendor.rating || 0
      });
      setEditMode(true);
      setCurrentId(vendor.id);
    } else {
      setFormData({
        vendorName: '', phone: '', email: '', address: '', gstNumber: '', rating: 0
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
      if (editMode) {
        await axios.put(`https://civi-app.onrender.com/api/vendors/${currentId}`, formData, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        Swal.fire('Updated!', 'Vendor has been updated.', 'success');
      } else {
        await axios.post('https://civi-app.onrender.com/api/vendors', formData, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        Swal.fire('Added!', 'New vendor has been added.', 'success');
      }
      handleClose();
      loadVendors();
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
        await axios.delete(`https://civi-app.onrender.com/api/vendors/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        Swal.fire('Deleted!', 'Vendor has been deleted.', 'success');
        loadVendors();
      } catch (error) {
        Swal.fire('Error', 'Failed to delete vendor', 'error');
      }
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: { xs: 2, sm: 4 }, mb: { xs: 2, sm: 4 } }}>
      <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} gap={2} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} mb={3}>
        <Typography variant="h4" component="h2" fontWeight="bold">
          Material Vendors
        </Typography>
        <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={() => handleOpen()}>
          Add Vendor
        </Button>
      </Box>

      <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
        <Table sx={{ minWidth: 650 }} aria-label="vendors table">
          <TableHead sx={{ backgroundColor: '#f8f9fa' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Vendor Name</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Contact Info</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>GST Number</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Rating</TableCell>
              <TableCell align="right" sx={{ fontWeight: 'bold' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {vendors.map((vendor) => (
              <TableRow key={vendor.id} hover>
                <TableCell>{vendor.vendorName}</TableCell>
                <TableCell>
                  <Typography variant="body2">{vendor.phone}</Typography>
                  <Typography variant="body2" color="textSecondary">{vendor.email}</Typography>
                </TableCell>
                <TableCell>{vendor.gstNumber}</TableCell>
                <TableCell>
                  <Rating value={Number(vendor.rating)} readOnly precision={0.5} size="small" />
                </TableCell>
                <TableCell align="right">
                  <IconButton color="primary" onClick={() => handleOpen(vendor)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(vendor.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {vendors.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                  <Typography variant="body1" color="textSecondary">No vendors found.</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editMode ? 'Edit Vendor' : 'Add New Vendor'}</DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent dividers>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField fullWidth label="Vendor Name" name="vendorName" value={formData.vendorName} onChange={handleChange} required />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Phone" name="phone" value={formData.phone} onChange={handleChange} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Email" type="email" name="email" value={formData.email} onChange={handleChange} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="GST Number" name="gstNumber" value={formData.gstNumber} onChange={handleChange} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography component="legend">Rating</Typography>
                <Rating
                  name="rating"
                  value={Number(formData.rating)}
                  precision={0.5}
                  onChange={(event, newValue) => {
                    setFormData({ ...formData, rating: newValue });
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Address" name="address" value={formData.address} onChange={handleChange} multiline rows={3} />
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

export default Vendors;
