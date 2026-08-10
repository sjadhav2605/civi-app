import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, Button, Form, Table } from 'react-bootstrap';
import { FaFileExcel, FaFilePdf, FaSearch } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { useLocation } from 'react-router-dom';

const Reports = () => {
  const location = useLocation();
  const [reportType, setReportType] = useState('daily');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [month, setMonth] = useState((new Date().getMonth() + 1).toString().padStart(2, '0'));
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState('');

  const fetchReport = async (autoFilter = '') => {
    setLoading(true);
    try {
      let url = 'https://civi-app.onrender.com/api/reports/';
      if (reportType === 'daily') {
        url += `daily?date=${date}`;
      } else {
        url += `monthly?month=${month}&year=${year}`;
      }
      const res = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      let fetchedRecords = res.data.data;
      const currentFilter = autoFilter || statusFilter;
      if (currentFilter) {
        fetchedRecords = fetchedRecords.filter(r => r.status === currentFilter);
      }
      setRecords(fetchedRecords);
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'Failed to fetch report', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (location.state && location.state.filterStatus) {
      setStatusFilter(location.state.filterStatus);
      fetchReport(location.state.filterStatus);
      // clear state so it doesn't refetch on re-render if not intended
      window.history.replaceState({}, document.title)
    }
  }, [location]);

  const handleExport = (format) => {
    let url = `https://civi-app.onrender.com/api/reports/export/${format}?type=${reportType}`;
    if (reportType === 'daily') {
      url += `&date=${date}`;
    } else {
      url += `&month=${month}&year=${year}`;
    }
    
    // Add token as query param since window.open won't send headers easily
    // In production, we'd use a different approach like downloading via fetch/blob
    const token = localStorage.getItem('token');
    // window.open(`${url}&token=${token}`, '_blank');
    
    // Better way using axios and blob
    axios.get(url, {
      responseType: 'blob',
      headers: { Authorization: `Bearer ${token}` }
    }).then(response => {
      const href = URL.createObjectURL(response.data);
      const link = document.createElement('a');
      link.href = href;
      link.setAttribute('download', `report_${Date.now()}.${format === 'excel' ? 'xlsx' : 'pdf'}`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(href);
    }).catch(err => {
      console.error(err);
      Swal.fire('Error', 'Failed to download report', 'error');
    });
  };

  return (
    <Container fluid>
      <Row className="mb-4">
        <Col>
          <h3 className="fw-bold text-dark mb-0">Reports</h3>
          <p className="text-muted mb-0">Generate and view attendance reports</p>
        </Col>
      </Row>

      <Card className="shadow-sm border-0 mb-4">
        <Card.Body className="p-3 p-md-4">
          <Row className="align-items-end g-3">
            <Col md={3}>
              <Form.Group>
                <Form.Label className="small fw-semibold text-muted mb-1">Report Type</Form.Label>
                <Form.Select value={reportType} onChange={(e) => { setReportType(e.target.value); setRecords([]); }} className="bg-light border-0">
                  <option value="daily">Daily Report</option>
                  <option value="monthly">Monthly Report</option>
                </Form.Select>
              </Form.Group>
            </Col>

            {reportType === 'daily' ? (
              <Col md={3}>
                <Form.Group>
                  <Form.Label className="small fw-semibold text-muted mb-1">Date</Form.Label>
                  <Form.Control type="date" value={date} onChange={(e) => setDate(e.target.value)} className="bg-light border-0" />
                </Form.Group>
              </Col>
            ) : (
              <>
                <Col md={2}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold text-muted mb-1">Month</Form.Label>
                    <Form.Select value={month} onChange={(e) => setMonth(e.target.value)} className="bg-light border-0">
                      {Array.from({length: 12}, (_, i) => i + 1).map(m => (
                        <option key={m} value={m.toString().padStart(2, '0')}>{m}</option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={2}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold text-muted mb-1">Year</Form.Label>
                    <Form.Control type="number" value={year} onChange={(e) => setYear(e.target.value)} className="bg-light border-0" />
                  </Form.Group>
                </Col>
              </>
            )}

            <Col md={2}>
              <Form.Group>
                <Form.Label className="small fw-semibold text-muted mb-1">Status Filter</Form.Label>
                <Form.Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-light border-0">
                  <option value="">All Statuses</option>
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Leave">Leave</option>
                  <option value="Half Day">Half Day</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={4} className="mt-3 mt-md-0 d-flex gap-2">
              <Button variant="primary" className="flex-grow-1 shadow-sm d-flex justify-content-center align-items-center" onClick={() => fetchReport()} disabled={loading}>
                <FaSearch className="me-2"/> {loading ? 'Searching...' : 'View'}
              </Button>
              <Button variant="success" className="shadow-sm btn-icon flex-shrink-0" style={{ width: 'auto', padding: '0 1rem' }} onClick={() => handleExport('excel')} disabled={records.length === 0} title="Export to Excel">
                <FaFileExcel className="me-2"/> Excel
              </Button>
              <Button variant="danger" className="shadow-sm btn-icon flex-shrink-0" style={{ width: 'auto', padding: '0 1rem' }} onClick={() => handleExport('pdf')} disabled={records.length === 0} title="Export to PDF">
                <FaFilePdf className="me-2"/> PDF
              </Button>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {records.length > 0 && (
        <Card className="shadow-sm border-0">
          <Card.Body className="p-0">
            <Table responsive hover className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="ps-4">Date</th>
                  <th>Employee Code</th>
                  <th>Name</th>
                  <th>Contractor</th>
                  <th>Status</th>
                  <th>In Time</th>
                  <th className="pe-4">Out Time</th>
                </tr>
              </thead>
              <tbody>
                {records.map((r) => (
                  <tr key={r.id}>
                    <td className="ps-4 fw-medium text-muted">{r.attendanceDate}</td>
                    <td className="fw-medium">{r.employee?.employeeCode}</td>
                    <td className="fw-bold text-dark">{r.employee?.employeeName}</td>
                    <td>{r.employee?.contractor?.contractorName}</td>
                    <td>
                      <span className={`badge rounded-pill shadow-sm px-3 py-2 ${r.status === 'Present' ? 'bg-success bg-opacity-75' : r.status === 'Absent' ? 'bg-danger bg-opacity-75' : 'bg-warning text-dark bg-opacity-75'}`}>
                        {r.status}
                      </span>
                    </td>
                    <td>{r.inTime || '-'}</td>
                    <td className="pe-4">{r.outTime || '-'}</td>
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

export default Reports;
