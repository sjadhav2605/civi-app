import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, Table, Button, Modal, Form, Spinner } from 'react-bootstrap';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import Swal from 'sweetalert2';

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [contractors, setContractors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    employeeCode: '',
    employeeName: '',
    contractorId: '',
    departmentId: '1', 
    designationId: '1',
    mobile: '',
    gender: 'Male',
    salary: ''
  });

  const fetchData = async () => {
    try {
      const [empRes, conRes] = await Promise.all([
        axios.get('https://civi-app.onrender.com/api/employees'),
        axios.get('https://civi-app.onrender.com/api/contractors')
      ]);
      setEmployees(empRes.data.data);
      setContractors(conRes.data.data);
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'Failed to fetch data', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleShow = (emp = null) => {
    if (emp) {
      setEditId(emp.id);
      setFormData({
        employeeCode: emp.employeeCode,
        employeeName: emp.employeeName,
        contractorId: emp.contractorId,
        departmentId: emp.departmentId || '1',
        designationId: emp.designationId || '1',
        mobile: emp.mobile || '',
        gender: emp.gender || 'Male',
        salary: emp.salary || ''
      });
    } else {
      setEditId(null);
      setFormData({
        employeeCode: '', employeeName: '', contractorId: '', departmentId: '1', designationId: '1', mobile: '', gender: 'Male', salary: ''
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
        await axios.put(`https://civi-app.onrender.com/api/employees/${editId}`, formData);
        Swal.fire('Success', 'Employee updated successfully', 'success');
      } else {
        await axios.post('https://civi-app.onrender.com/api/employees', formData);
        Swal.fire('Success', 'Employee created successfully', 'success');
      }
      handleClose();
      fetchData();
    } catch (err) {
      Swal.fire('Error', err.response?.data?.message || 'Action failed', 'error');
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`https://civi-app.onrender.com/api/employees/${id}`);
        Swal.fire('Deleted!', 'Employee has been deleted.', 'success');
        fetchData();
      } catch (err) {
        Swal.fire('Error', 'Failed to delete employee', 'error');
      }
    }
  };

  return (
    <Container fluid>
      <Row className="mb-4 align-items-center flex-column flex-sm-row gap-3 text-center text-sm-start">
        <Col>
          <h3 className="fw-bold text-dark mb-0">Employees</h3>
          <p className="text-muted mb-0">Manage your workforce details</p>
        </Col>
        <Col xs="auto">
          <Button variant="primary" onClick={() => handleShow()} className="d-flex align-items-center px-4 shadow-sm">
            <FaPlus className="me-2"/> Add Employee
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
                  <th>Name</th>
                  <th>Contractor</th>
                  <th>Mobile</th>
                  <th className="pe-4 text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.length > 0 ? employees.map(e => (
                  <tr key={e.id}>
                    <td className="ps-4 fw-medium text-muted">{e.employeeCode}</td>
                    <td className="fw-bold text-dark">{e.employeeName}</td>
                    <td>{e.contractor?.contractorName || '-'}</td>
                    <td>{e.mobile || '-'}</td>
                    <td className="pe-4 text-end">
                      <Button variant="light" size="sm" className="me-2 btn-icon text-primary shadow-sm" onClick={() => handleShow(e)} title="Edit">
                        <FaEdit />
                      </Button>
                      <Button variant="light" size="sm" className="btn-icon text-danger shadow-sm" onClick={() => handleDelete(e.id)} title="Delete">
                        <FaTrash />
                      </Button>
                    </td>
                  </tr>
                )) : <tr><td colSpan="5" className="text-center p-4 text-muted">No employees found</td></tr>}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editId ? 'Edit Employee' : 'Add Employee'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Employee Code *</Form.Label>
                  <Form.Control type="text" name="employeeCode" value={formData.employeeCode} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Employee Name *</Form.Label>
                  <Form.Control type="text" name="employeeName" value={formData.employeeName} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Contractor *</Form.Label>
                  <Form.Select name="contractorId" value={formData.contractorId} onChange={handleChange} required>
                    <option value="">Select Contractor</option>
                    {contractors.map(c => <option key={c.id} value={c.id}>{c.contractorName}</option>)}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Mobile</Form.Label>
                  <Form.Control type="text" name="mobile" value={formData.mobile} onChange={handleChange} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Gender</Form.Label>
                  <Form.Select name="gender" value={formData.gender} onChange={handleChange}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Salary</Form.Label>
                  <Form.Control type="number" name="salary" value={formData.salary} onChange={handleChange} />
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

export default Employees;
