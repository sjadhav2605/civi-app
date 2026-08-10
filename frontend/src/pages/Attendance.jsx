import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, Table, Button, Form, Spinner } from 'react-bootstrap';
import { FaCheck } from 'react-icons/fa';
import Swal from 'sweetalert2';

const Attendance = () => {
  const [employees, setEmployees] = useState([]);
  const [contractors, setContractors] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const [filters, setFilters] = useState({
    date: new Date().toISOString().split('T')[0],
    contractorId: ''
  });

  useEffect(() => {
    const fetchContractors = async () => {
      try {
        const res = await axios.get('https://civi-app.onrender.com/api/contractors');
        setContractors(res.data.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchContractors();
  }, []);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const loadEmployees = async () => {
    if (!filters.contractorId) {
      return Swal.fire('Warning', 'Please select a contractor first', 'warning');
    }
    setLoading(true);
    try {
      const res = await axios.get(`https://civi-app.onrender.com/api/employees?contractorId=${filters.contractorId}`);
      
      // Initialize attendance state for each employee
      const emps = res.data.data.map(emp => ({
        ...emp,
        attendanceStatus: 'Present',
        inTime: '09:00',
        outTime: '18:00'
      }));
      setEmployees(emps);
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'Failed to load employees', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAttendanceChange = (index, field, value) => {
    const newEmps = [...employees];
    newEmps[index][field] = value;
    setEmployees(newEmps);
  };

  const submitAttendance = async (index) => {
    const emp = employees[index];
    try {
      await axios.post('https://civi-app.onrender.com/api/attendance', {
        employeeId: emp.id,
        attendanceDate: filters.date,
        status: emp.attendanceStatus,
        inTime: emp.attendanceStatus === 'Absent' || emp.attendanceStatus === 'Leave' ? null : emp.inTime,
        outTime: emp.attendanceStatus === 'Absent' || emp.attendanceStatus === 'Leave' ? null : emp.outTime,
      });
      Swal.fire('Success', `Attendance marked for ${emp.employeeName}`, 'success');
    } catch (err) {
      Swal.fire('Error', err.response?.data?.message || 'Failed to mark attendance', 'error');
    }
  };

  return (
    <Container fluid>
      <Row className="mb-4">
        <Col>
          <h3 className="fw-bold text-dark mb-0">Mark Attendance</h3>
          <p className="text-muted mb-0">Record daily attendance for employees</p>
        </Col>
      </Row>

      <Card className="shadow-sm border-0 mb-4">
        <Card.Body className="p-3 p-md-4">
          <Row className="align-items-end g-3">
            <Col md={3}>
              <Form.Group>
                <Form.Label className="small fw-semibold text-muted mb-1">Date</Form.Label>
                <Form.Control type="date" name="date" value={filters.date} onChange={handleFilterChange} className="bg-light border-0" />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group>
                <Form.Label className="small fw-semibold text-muted mb-1">Contractor</Form.Label>
                <Form.Select name="contractorId" value={filters.contractorId} onChange={handleFilterChange} className="bg-light border-0">
                  <option value="">Select Contractor</option>
                  {contractors.map(c => <option key={c.id} value={c.id}>{c.contractorName}</option>)}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Button variant="primary" className="w-100 py-2 shadow-sm" onClick={loadEmployees} disabled={loading}>
                {loading ? 'Loading...' : 'Load Employees'}
              </Button>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {employees.length > 0 && (
        <Card className="shadow-sm border-0">
          <Card.Body className="p-0">
            <Table responsive hover className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="ps-4">Code</th>
                  <th>Name</th>
                  <th>Status</th>
                  <th>In Time</th>
                  <th>Out Time</th>
                  <th className="pe-4 text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp, index) => (
                  <tr key={emp.id}>
                    <td className="ps-4 fw-medium text-muted">{emp.employeeCode}</td>
                    <td className="fw-bold text-dark">{emp.employeeName}</td>
                    <td style={{ width: '150px' }}>
                      <Form.Select 
                        className="bg-light border-0"
                        size="sm" 
                        value={emp.attendanceStatus} 
                        onChange={(e) => handleAttendanceChange(index, 'attendanceStatus', e.target.value)}
                      >
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                        <option value="Leave">Leave</option>
                        <option value="Half Day">Half Day</option>
                      </Form.Select>
                    </td>
                    <td style={{ width: '130px' }}>
                      <Form.Control 
                        className="bg-light border-0"
                        type="time" 
                        size="sm" 
                        value={emp.inTime} 
                        onChange={(e) => handleAttendanceChange(index, 'inTime', e.target.value)}
                        disabled={emp.attendanceStatus === 'Absent' || emp.attendanceStatus === 'Leave'}
                      />
                    </td>
                    <td style={{ width: '130px' }}>
                      <Form.Control 
                        className="bg-light border-0"
                        type="time" 
                        size="sm" 
                        value={emp.outTime} 
                        onChange={(e) => handleAttendanceChange(index, 'outTime', e.target.value)}
                        disabled={emp.attendanceStatus === 'Absent' || emp.attendanceStatus === 'Leave'}
                      />
                    </td>
                    <td className="pe-4 text-end">
                      <Button variant="success" size="sm" className="px-3 shadow-sm d-inline-flex align-items-center" onClick={() => submitAttendance(index)}>
                        <FaCheck className="me-1" /> Save
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};

export default Attendance;
