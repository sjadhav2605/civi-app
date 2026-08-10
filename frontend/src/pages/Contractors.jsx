import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, Table, Button, Modal, Form, Spinner } from 'react-bootstrap';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import Swal from 'sweetalert2';

const Contractors = () => {
  const [contractors, setContractors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    contractorCode: '',
    contractorName: '',
    companyName: '',
    ownerName: '',
    gstNumber: '',
    mobileNumber: '',
    email: '',
    address: ''
  });

  const fetchContractors = async () => {
    try {
      const res = await axios.get('https://civi-app.onrender.com/api/contractors');
      setContractors(res.data.data);
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'Failed to fetch contractors', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContractors();
  }, []);

  const handleShow = (contractor = null) => {
    if (contractor) {
      setEditId(contractor.id);
      setFormData({
        contractorCode: contractor.contractorCode,
        contractorName: contractor.contractorName,
        companyName: contractor.companyName || '',
        ownerName: contractor.ownerName || '',
        gstNumber: contractor.gstNumber || '',
        mobileNumber: contractor.mobileNumber || '',
        email: contractor.email || '',
        address: contractor.address || ''
      });
    } else {
      setEditId(null);
      setFormData({
        contractorCode: '', contractorName: '', companyName: '', ownerName: '', gstNumber: '', mobileNumber: '', email: '', address: ''
      });
    }
    setShowModal(true);
  };

  const handleClose = () => setShowModal(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`https://civi-app.onrender.com/api/contractors/${editId}`, formData);
        Swal.fire('Success', 'Contractor updated successfully', 'success');
      } else {
        await axios.post('https://civi-app.onrender.com/api/contractors', formData);
        Swal.fire('Success', 'Contractor created successfully', 'success');
      }
      handleClose();
      fetchContractors();
    } catch (err) {
      Swal.fire('Error', err.response?.data?.message || 'Action failed', 'error');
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
        await axios.delete(`https://civi-app.onrender.com/api/contractors/${id}`);
        Swal.fire('Deleted!', 'Contractor has been deleted.', 'success');
        fetchContractors();
      } catch (err) {
        Swal.fire('Error', 'Failed to delete contractor', 'error');
      }
    }
  };

  return (
    <Container fluid>
      <Row className="mb-4 align-items-center flex-column flex-sm-row gap-3 text-center text-sm-start">
        <Col>
          <h3 className="fw-bold text-dark mb-0">Contractors</h3>
          <p className="text-muted mb-0">Manage your contractor details and records</p>
        </Col>
        <Col xs="auto">
          <Button variant="primary" onClick={() => handleShow()} className="d-flex align-items-center px-4 shadow-sm">
            <FaPlus className="me-2"/> Add Contractor
          </Button>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <Card.Body className="p-0">
          {loading ? (
            <div className="text-center p-5"><Spinner animation="border" variant="primary" /></div>
          ) : (
            <Table responsive hover className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="ps-4">Code</th>
                  <th>Contractor Name</th>
                  <th>Company Name</th>
                  <th>Mobile</th>
                  <th className="pe-4 text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {contractors.length > 0 ? contractors.map(c => (
                  <tr key={c.id}>
                    <td className="ps-4 fw-medium text-muted">{c.contractorCode}</td>
                    <td className="fw-bold text-dark">{c.contractorName}</td>
                    <td>{c.companyName || '-'}</td>
                    <td>{c.mobileNumber || '-'}</td>
                    <td className="pe-4 text-end">
                      <Button variant="light" size="sm" className="me-2 btn-icon text-primary shadow-sm" onClick={() => handleShow(c)} title="Edit">
                        <FaEdit />
                      </Button>
                      <Button variant="light" size="sm" className="btn-icon text-danger shadow-sm" onClick={() => handleDelete(c.id)} title="Delete">
                        <FaTrash />
                      </Button>
                    </td>
                  </tr>
                )) : <tr><td colSpan="5" className="text-center p-4 text-muted">No contractors found</td></tr>}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editId ? 'Edit Contractor' : 'Add Contractor'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Contractor Code *</Form.Label>
                  <Form.Control type="text" name="contractorCode" value={formData.contractorCode} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Contractor Name *</Form.Label>
                  <Form.Control type="text" name="contractorName" value={formData.contractorName} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Company Name</Form.Label>
                  <Form.Control type="text" name="companyName" value={formData.companyName} onChange={handleChange} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Owner Name</Form.Label>
                  <Form.Control type="text" name="ownerName" value={formData.ownerName} onChange={handleChange} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Mobile Number</Form.Label>
                  <Form.Control type="text" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>GST Number</Form.Label>
                  <Form.Control type="text" name="gstNumber" value={formData.gstNumber} onChange={handleChange} />
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Cancel</Button>
            <Button variant="primary" type="submit">Save</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default Contractors;
