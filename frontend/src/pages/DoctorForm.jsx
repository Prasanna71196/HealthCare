import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../api';
import { toast } from 'react-toastify';

function DoctorForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    specialization: '',
    phone: '',
    room_number: '',
    status: 'Active',
  });

  // For simplicity, assume doctor is created in admin with a linked user.
  // In this UI, focus on editing doctor details (specialization, status, etc.)

  useEffect(() => {
    if (!isEdit) return;

    api
      .get(`/api/doctors/${id}/`)
      .then((res) => {
        const d = res.data;
        setForm({
          username: d.user?.username || '',
          specialization: d.specialization || '',
          phone: d.phone || '',
          room_number: d.room_number || '',
          status: d.status || 'Active',
        });
      })
      .catch(() => {
        toast.error('Failed to load doctor');
      });
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      specialization: form.specialization,
      phone: form.phone,
      room_number: form.room_number,
      status: form.status,
    };

    try {
      if (isEdit) {
        await api.patch(`/api/doctors/${id}/`, payload);
        toast.success('Doctor updated');
      } else {
        // For now, creation done via admin; you can later extend this to send user id
        toast.error('Create doctor from Django admin for now');
        return;
      }
      navigate('/doctors');
    } catch (err) {
      toast.error('Failed to submit doctor');
    }
  };

  return (
    <div>
      <h2
        style={{
          margin: '0 0 12px',
          color: '#fff',
          background: '#23527c',
          padding: '10px 16px',
          borderRadius: 3,
        }}
      >
        {isEdit ? 'Edit Doctor' : 'Add Doctor'}
      </h2>

      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: 3,
          border: '1px solid #e3e3e3',
          padding: 16,
          boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
          maxWidth: 500,
        }}
      >
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', marginBottom: 4 }}>Doctor Username</label>
            <input
              type="text"
              name="username"
              value={form.username}
              disabled
              style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
            />
            <small style={{ color: '#777' }}>
              Change doctor user from Django admin.
            </small>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', marginBottom: 4 }}>Specialization</label>
            <input
              type="text"
              name="specialization"
              value={form.specialization}
              onChange={handleChange}
              style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', marginBottom: 4 }}>Phone</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', marginBottom: 4 }}>Room Number</label>
            <input
              type="text"
              name="room_number"
              value={form.room_number}
              onChange={handleChange}
              style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 4 }}>Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
            >
              <option>Active</option>
              <option>On Leave</option>
              <option>Retired</option>
            </select>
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

          <Link
            to="/doctors"
            style={{
              marginLeft: 10,
              padding: '8px 16px',
              backgroundColor: '#6c757d',
              color: '#fff',
              borderRadius: 3,
              textDecoration: 'none',
              fontSize: 14,
            }}
          >
            Cancel
          </Link>
        </form>
      </div>
    </div>
  );
}

export default DoctorForm;
