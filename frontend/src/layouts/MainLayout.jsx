import React, { useContext, useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Nav, Button, Offcanvas } from 'react-bootstrap';
import { FaSignOutAlt, FaTachometerAlt, FaUsers, FaUserTie, FaCalendarCheck, FaChartBar, FaBars, FaBuilding, FaHardHat, FaTruck, FaCubes, FaBoxes } from 'react-icons/fa';

const MainLayout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active bg-primary text-white shadow-sm' : 'text-dark';
  };

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const renderNavLinks = () => (
    <Nav variant="pills" className="flex-column mb-auto gap-2" style={{ overflowY: 'auto' }}>
      <Nav.Link as={Link} to="/" className={isActive('/')} onClick={handleNavClick}><FaTachometerAlt className="me-3" />Dashboard</Nav.Link>
      <Nav.Link as={Link} to="/clients" className={isActive('/clients')} onClick={handleNavClick}><FaBuilding className="me-3" />Clients</Nav.Link>
      <Nav.Link as={Link} to="/projects" className={isActive('/projects')} onClick={handleNavClick}><FaHardHat className="me-3" />Projects</Nav.Link>
      <hr className="my-1" />
      <Nav.Link as={Link} to="/materials" className={isActive('/materials')} onClick={handleNavClick}><FaCubes className="me-3" />Materials</Nav.Link>
      <Nav.Link as={Link} to="/vendors" className={isActive('/vendors')} onClick={handleNavClick}><FaTruck className="me-3" />Vendors</Nav.Link>
      <Nav.Link as={Link} to="/inventory" className={isActive('/inventory')} onClick={handleNavClick}><FaBoxes className="me-3" />Site Inventory</Nav.Link>
      <hr className="my-1" />
      <Nav.Link as={Link} to="/contractors" className={isActive('/contractors')} onClick={handleNavClick}><FaUserTie className="me-3" />Contractors</Nav.Link>
      <Nav.Link as={Link} to="/employees" className={isActive('/employees')} onClick={handleNavClick}><FaUsers className="me-3" />Employees</Nav.Link>
      <Nav.Link as={Link} to="/attendance" className={isActive('/attendance')} onClick={handleNavClick}><FaCalendarCheck className="me-3" />Attendance</Nav.Link>
      <Nav.Link as={Link} to="/reports" className={isActive('/reports')} onClick={handleNavClick}><FaChartBar className="me-3" />Reports</Nav.Link>
    </Nav>
  );

  const renderUserInfo = () => (
    <div className="d-flex align-items-center text-dark text-decoration-none w-100 justify-content-between p-2 rounded bg-light border mt-auto">
      <div className="d-flex flex-column overflow-hidden">
        <strong className="text-truncate">{user?.name || 'User'}</strong>
        <small className="text-muted text-truncate" style={{ fontSize: '0.8rem' }}>{user?.role || 'Role'}</small>
      </div>
      <Button variant="outline-danger" size="sm" onClick={handleLogout} title="Logout" className="ms-2">
        <FaSignOutAlt />
      </Button>
    </div>
  );

  return (
    <div className="d-flex" style={{ minHeight: '100vh', overflow: 'hidden' }}>
      {/* Sidebar */}
      <div className="sidebar bg-white d-none d-md-flex flex-column flex-shrink-0 p-3 shadow" style={{ width: '260px', zIndex: 1000 }}>
        <a href="/" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-dark text-decoration-none w-100">
          <span className="fs-4 fw-bold text-primary mb-2 mt-2">Construction MS</span>
        </a>
        <hr className="mt-0" />
        {renderNavLinks()}
        <hr />
        {renderUserInfo()}
      </div>

      {/* Mobile Offcanvas Sidebar */}
      <Offcanvas show={isMobileMenuOpen} onHide={() => setIsMobileMenuOpen(false)} placement="start">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title className="fs-4 fw-bold text-primary">Construction MS</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="d-flex flex-column">
          {renderNavLinks()}
          <hr />
          {renderUserInfo()}
        </Offcanvas.Body>
      </Offcanvas>

      {/* Main Content Area */}
      <div className="d-flex flex-column flex-grow-1 bg-light" style={{ overflowY: 'auto', overflowX: 'hidden', height: '100vh' }}>
        {/* Mobile Header */}
        <div className="bg-white p-3 shadow-sm d-flex justify-content-between align-items-center d-md-none sticky-top" style={{ zIndex: 1000 }}>
           <span className="fs-5 fw-bold text-primary">Construction MS</span>
           <div className="d-flex gap-3 align-items-center">
             <Button variant="outline-danger" size="sm" onClick={handleLogout}><FaSignOutAlt /></Button>
             <FaBars size={24} className="text-secondary" style={{ cursor: 'pointer' }} onClick={() => setIsMobileMenuOpen(true)} />
           </div>
        </div>
        
        {/* Mobile Navigation */}
        <div className="d-md-none bg-white p-2 shadow-sm d-flex justify-content-around align-items-center overflow-auto border-bottom flex-wrap gap-2">
           <Link to="/" className={`text-decoration-none p-2 ${location.pathname === '/' ? 'text-primary fw-bold' : 'text-secondary'}`}><FaTachometerAlt size={20}/></Link>
           <Link to="/clients" className={`text-decoration-none p-2 ${location.pathname === '/clients' ? 'text-primary fw-bold' : 'text-secondary'}`}><FaBuilding size={20}/></Link>
           <Link to="/projects" className={`text-decoration-none p-2 ${location.pathname === '/projects' ? 'text-primary fw-bold' : 'text-secondary'}`}><FaHardHat size={20}/></Link>
           <Link to="/materials" className={`text-decoration-none p-2 ${location.pathname === '/materials' ? 'text-primary fw-bold' : 'text-secondary'}`}><FaCubes size={20}/></Link>
           <Link to="/vendors" className={`text-decoration-none p-2 ${location.pathname === '/vendors' ? 'text-primary fw-bold' : 'text-secondary'}`}><FaTruck size={20}/></Link>
           <Link to="/inventory" className={`text-decoration-none p-2 ${location.pathname === '/inventory' ? 'text-primary fw-bold' : 'text-secondary'}`}><FaBoxes size={20}/></Link>
           <Link to="/employees" className={`text-decoration-none p-2 ${location.pathname === '/employees' ? 'text-primary fw-bold' : 'text-secondary'}`}><FaUsers size={20}/></Link>
        </div>

        <div className="container-fluid p-2 p-md-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
