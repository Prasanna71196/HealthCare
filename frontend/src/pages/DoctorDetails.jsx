import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { toast } from 'react-toastify';

function DoctorDetails() {
  const { id } = useParams(); // doctor id
  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);

  // load doctor info
  useEffect(() => {
    api
      .get(`/api/doctors/${id}/`)
      .then((res) => setDoctor(res.data))
      .catch(() => toast.error('Failed to load doctor'));
  }, [id]);

  // load this doctor's appointments
  useEffect(() => {
    api
      .get(`/api/appointments/?doctor=${id}`)
      .then((res) => setAppointments(res.data))
      .catch(() => toast.error('Failed to load appointments'));
  }, [id]);

  const handleStatusChange = async (appointmentId, newStatus) => {
    try {
      const res = await api.patch(`/api/appointments/${appointmentId}/`, {
        status: newStatus,
      });
      setAppointments((prev) =>
        prev.map((a) => (a.id === appointmentId ? { ...a, status: res.data.status } : a))
      );
      toast.success(`Status updated to ${newStatus}`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  if (!doctor) return <p>Loading...</p>;

  return (
    <div>
      {/* Title */}
      <h2
        style={{
          margin: '0 0 12px',
          color: '#fff',
          background: '#23527c',
          padding: '10px 16px',
          borderRadius: 3,
        }}
      >
        Doctor Details
      </h2>

      {/* Doctor info card */}
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: 3,
          border: '1px solid #e3e3e3',
          padding: 16,
          boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
          marginBottom: 16,
        }}
      >
        <h3 style={{ marginTop: 0, marginBottom: 8, color: '#28a745', fontSize: 18 }}>
          {doctor.user?.username}
        </h3>
        <p style={{ margin: 0 }}>Specialization: {doctor.specialization || '-'}</p>
        <p style={{ margin: 0 }}>Phone: {doctor.phone || '-'}</p>
        <p style={{ margin: 0 }}>Room: {doctor.room_number || '-'}</p>
        <p style={{ margin: 0 }}>Status: {doctor.status}</p>
      </div>

      {/* Appointments for this doctor */}
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: 3,
          border: '1px solid #e3e3e3',
          padding: 16,
          boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
        }}
      >
        <h3
          style={{
            marginTop: 0,
            marginBottom: 12,
            color: '#28a745',
            fontSize: 18,
          }}
        >
          Scheduled Appointments
        </h3>

        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: 14,
          }}
        >
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5' }}>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>ID</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Patient ID</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Date</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Time</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Status</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a.id}>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{a.id}</td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{a.patient}</td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{a.date}</td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{a.time}</td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '3px 8px',
                      borderRadius: 12,
                      backgroundColor:
                        a.status === 'Completed'
                          ? '#28a745'
                          : a.status === 'Cancelled'
                          ? '#dc3545'
                          : '#ffc107',
                      color: '#fff',
                      fontSize: 12,
                    }}
                  >
                    {a.status}
                  </span>
                </td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>
                  <button
                    onClick={() => handleStatusChange(a.id, 'Completed')}
                    style={{
                      padding: '4px 10px',
                      marginRight: 6,
                      border: 'none',
                      borderRadius: 3,
                      backgroundColor: '#28a745',
                      color: '#fff',
                      fontSize: 12,
                      cursor: 'pointer',
                    }}
                  >
                    COMPLETE
                  </button>
                  <button
                    onClick={() => handleStatusChange(a.id, 'Cancelled')}
                    style={{
                      padding: '4px 10px',
                      border: 'none',
                      borderRadius: 3,
                      backgroundColor: '#dc3545',
                      color: '#fff',
                      fontSize: 12,
                      cursor: 'pointer',
                    }}
                  >
                    CANCEL
                  </button>
                </td>
              </tr>
            ))}

            {appointments.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  style={{
                    padding: 12,
                    textAlign: 'center',
                    color: '#777',
                  }}
                >
                  No appointments for this doctor
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div style={{ marginTop: 12 }}>
          <Link to="/doctors" style={{ color: '#007bff', textDecoration: 'none' }}>
            ← Back to Doctors
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DoctorDetails;
