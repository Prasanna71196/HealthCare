import { Routes, Route, NavLink, useNavigate, useLocation } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Appointments from './pages/Appointments.jsx';
import PatientForm from './pages/PatientForm.jsx';
import PatientsList from './pages/PatientsList.jsx';
import DoctorsList from './pages/DoctorsList.jsx';
import PatientDetails from './pages/PatientDetails.jsx';
import RoomAllotments from './pages/RoomAllotments.jsx';
import Payments from './pages/Payments.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import { logout } from './auth';
import Dashboard from './pages/Dashboard.jsx';
import DoctorDetails from './pages/DoctorDetails.jsx';
import DoctorForm from './pages/DoctorForm.jsx';  // add this line


const navItemStyle = ({ isActive }) => ({
  padding: '10px 18px',
  marginRight: 6,
  borderRadius: 4,
  backgroundColor: isActive ? '#006d3b' : '#028a4c',
  color: '#fff',
  textDecoration: 'none',
  fontSize: 14,
  display: 'inline-flex',
  alignItems: 'center',
  border: '1px solid #007a42',
});


function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  const showHeader = location.pathname !== '/';

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#e6f4ef' }}>
      {showHeader && (
        <header style={{ backgroundColor: '#00a651' }}>
          <div
            style={{
              maxWidth: 1200,
              margin: '0 auto',
              padding: '10px 20px 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  backgroundColor: '#fff',
                }}
              />
              <span
                style={{
                  color: '#fff',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                ProClinic
              </span>
            </div>

            <nav style={{ display: 'flex', alignItems: 'center' }}>
              <NavLink to="/dashboard" style={navItemStyle}>
                Dashboard
              </NavLink>
              <NavLink to="/patients" style={navItemStyle}>
                Patients
              </NavLink>
              <NavLink to="/doctors" style={navItemStyle}>
                Doctors
              </NavLink>
              <NavLink to="/appointments" style={navItemStyle}>
                Appointments
              </NavLink>
              <NavLink to="/payments" style={navItemStyle}>
                Payments
              </NavLink>
              <NavLink to="/rooms" style={navItemStyle}>
                Room Allotments
              </NavLink>

              <button
                onClick={handleLogout}
                style={{
                  marginLeft: 12,
                  padding: '8px 14px',
                  borderRadius: 4,
                  border: '1px solid #ffffff',
                  backgroundColor: 'transparent',
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                Logout
              </button>
            </nav>
          </div>
        </header>
      )}

      {/* Page content */}
      <main style={{ padding: '24px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px' }}>
          <Routes>
            {/* Public route */}
            <Route path="/" element={<Login />} />

            {/* Protected routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/patients"
              element={
                <ProtectedRoute>
                  <PatientsList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patients/add"
              element={
                <ProtectedRoute>
                  <PatientForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patients/:id"
              element={
                <ProtectedRoute>
                  <PatientDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="/patients/:id/edit"
              element={
                <ProtectedRoute>
                  <PatientForm />
                </ProtectedRoute>
              }
            />

            <Route
              path="/doctors"
              element={
                <ProtectedRoute>
                  <DoctorsList />
                </ProtectedRoute>
              }
            />

            <Route
  path="/doctors"
  element={
    <ProtectedRoute>
      <DoctorsList />
    </ProtectedRoute>
  }
/>

<Route
  path="/doctors/:id"
  element={
    <ProtectedRoute>
      <DoctorDetails />
    </ProtectedRoute>
  }
/>

<Route
  path="/doctors/:id/edit"
  element={
    <ProtectedRoute>
      <DoctorForm />
    </ProtectedRoute>
  }
/>
            <Route
              path="/appointments"
              element={
                <ProtectedRoute>
                  <Appointments />
                </ProtectedRoute>
              }
            />
            <Route
              path="/rooms"
              element={
                <ProtectedRoute>
                  <RoomAllotments />
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/payments"
              element={
                <ProtectedRoute>
                  <Payments />
                </ProtectedRoute>
              }
            />

            
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
