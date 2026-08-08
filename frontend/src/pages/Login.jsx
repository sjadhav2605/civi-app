import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { FaSignInAlt, FaEnvelope, FaLock } from 'react-icons/fa';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post('https://civi-app.onrender.com/api/auth/login', {
        email,
        password
      });

      if (res.data.success) {
        login(res.data.data, res.data.data.token);
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f4f7f6 0%, #e5e7eb 100%)' }}>
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={5}>
            <Card className="border-0 shadow-lg overflow-hidden" style={{ borderRadius: '16px' }}>
              <div className="bg-primary text-white p-4 text-center">
                <h3 className="fw-bold mb-1"><FaSignInAlt className="me-2" /> Welcome Back</h3>
                <p className="mb-0 text-white-50">Sign in to your account</p>
              </div>
              <Card.Body className="p-5">
                <div className="text-center mb-4">
                  <h4 className="fw-bold text-dark">Manpower MS</h4>
                  <p className="text-muted small">Enter your credentials to access the system</p>
                </div>
                
                {error && <Alert variant="danger" className="border-0 rounded-3">{error}</Alert>}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-4">
                    <Form.Label className="small fw-semibold text-muted mb-1">Email Address</Form.Label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-muted"><FaEnvelope /></span>
                      <Form.Control 
                        type="email" 
                        placeholder="admin@example.com" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="bg-light border-start-0 ps-0"
                        style={{ boxShadow: 'none' }}
                      />
                    </div>
                  </Form.Group>

                  <Form.Group className="mb-5">
                    <Form.Label className="small fw-semibold text-muted mb-1">Password</Form.Label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-muted"><FaLock /></span>
                      <Form.Control 
                        type="password" 
                        placeholder="••••••••" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="bg-light border-start-0 ps-0"
                        style={{ boxShadow: 'none' }}
                      />
                    </div>
                  </Form.Group>

                  <Button variant="primary" type="submit" className="w-100 py-2 fw-bold" disabled={loading} style={{ borderRadius: '8px' }}>
                    {loading ? 'Authenticating...' : 'Sign In'}
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;
