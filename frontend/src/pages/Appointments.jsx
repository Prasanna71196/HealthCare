import { useEffect, useState } from 'react';
import api from '../api';
import { toast } from 'react-toastify';

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({
    patient: '',
    doctor: '',
    date: '',
    time: '',
    reason: '',
  });

  // Load appointments from API
  useEffect(() => {
    api
      .get('/api/appointments/')
      .then((res) => setAppointments(res.data))
      .catch(() => toast.error('Failed to load appointments'));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      patient: form.patient,   // should be patient id
      doctor: form.doctor,     // should be doctor id
      date: form.date,
      time: form.time,
      reason: form.reason,
      status: 'Scheduled',
    };

    try {
      const res = await api.post('/api/appointments/', payload);
      setAppointments((prev) => [...prev, res.data]);
      toast.success('Appointment created');
      setForm({
        patient: '',
        doctor: '',
        date: '',
        time: '',
        reason: '',
      });
    } catch (err) {
      toast.error('Failed to create appointment');
    }
  };

const handleDelete = async (id) => {
  if (!window.confirm('Delete this appointment?')) return;

  try {
    await api.delete(`/api/appointments/${id}/`);
    setAppointments((prev) => prev.filter((a) => a.id !== id));
    toast.success('Appointment deleted');
  } catch (err) {
    toast.error('Failed to delete appointment');
  }
};


  return (
    <div>
      {/* Blue title bar */}
      <h2
        style={{
          margin: '0 0 12px',
          color: '#fff',
          background: '#23527c',
          padding: '10px 16px',
          borderRadius: 3,
        }}
      >
        Appointments
      </h2>

      {/* Add Appointment card */}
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
        <h3
          style={{
            marginTop: 0,
            marginBottom: 16,
            color: '#28a745',
            fontSize: 18,
          }}
        >
          Add Appointment
        </h3>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Patient ID</label>
              <input
                type="number"
                name="patient"
                value={form.patient}
                onChange={handleChange}
                placeholder="Enter patient ID"
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
                required
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Doctor ID</label>
              <input
                type="number"
                name="doctor"
                value={form.doctor}
                onChange={handleChange}
                placeholder="Enter doctor ID"
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
                required
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Date</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
                required
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Time</label>
              <input
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
                required
              />
            </div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', marginBottom: 4 }}>Problem / Reason</label>
            <textarea
              name="reason"
              rows="2"
              value={form.reason}
              onChange={handleChange}
              style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
            />
          </div>

          <button
            type="submit"
            style={{
              padding: '8px 20px',
              backgroundColor: '#28a745',
              color: '#fff',
              border: 'none',
              borderRadius: 3,
              cursor: 'pointer',
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            Submit
          </button>
        </form>
      </div>

      {/* Appointments list card */}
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
          Appointments List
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
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Doctor ID</th>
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
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{a.doctor}</td>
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
    onClick={() => handleDelete(a.id)}
    style={{
      padding: '4px 10px',
      marginRight: 6,
      border: 'none',
      borderRadius: 3,
      backgroundColor: '#dc3545',
      color: '#fff',
      fontSize: 12,
      cursor: 'pointer',
    }}
  >
    DELETE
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
                  No appointments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Appointments;
