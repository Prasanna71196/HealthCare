import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../api';
import { toast } from 'react-toastify';

function PatientForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    date_of_birth: '',
    age: '',
    phone: '',
    gender: 'Male',
    address: '',
    status: 'Active',
  });

  useEffect(() => {
    if (isEdit) {
      api.get(`/api/patients/${id}/`).then((res) => {
        const p = res.data;
        setForm((prev) => ({
          ...prev,
          name: p.user?.username || '',
          email: p.user?.email || '',
          date_of_birth: p.date_of_birth || '',
          address: p.medical_history || '',
        }));
      }).catch(() => {
        toast.error('Failed to load patient');
      });
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  const payload = {
    date_of_birth: form.date_of_birth,
    medical_history: form.address,
    status: form.status,      // must match model field name
    phone: form.phone,        // or phone_number if that’s the field
    age: form.age,
    gender: form.gender,
  };

  try {
    if (isEdit) {
      await api.patch(`/api/patients/${id}/`, payload); // partial update
      toast.success('Patient updated');
    } else {
      await api.post('/api/patients/', payload);
      toast.success('Patient created');
    }
    navigate('/patients');
  } catch (err) {
    toast.error('Failed to submit patient');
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
        {isEdit ? 'Edit Patient' : 'Add Patient'}
      </h2>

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
            marginBottom: 16,
            color: '#28a745',
            fontSize: 18,
          }}
        >
          {isEdit ? 'Edit Patient' : 'Add Patient'}
        </h3>

        <form onSubmit={handleSubmit}>
          {/* Row 1 */}
          <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Patient Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                disabled={isEdit}
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Date Of Birth</label>
              <input
                type="date"
                name="date_of_birth"
                value={form.date_of_birth}
                onChange={handleChange}
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
              />
            </div>
          </div>

          {/* Row 2 */}
          <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Age</label>
              <input
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Phone</label>
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
              />
            </div>
          </div>

          {/* Row 3 */}
          <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                disabled={isEdit}
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Gender</label>
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          {/* Address */}
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', marginBottom: 4 }}>Address</label>
            <textarea
              name="address"
              rows="3"
              value={form.address}
              onChange={handleChange}
              style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
            />
          </div>

          {/* Status */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 4 }}>Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
            >
              <option>Active</option>
              <option>Completed</option>
              <option>Cancelled</option>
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
            to="/patients"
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

export default PatientForm;
