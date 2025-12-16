import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { toast } from 'react-toastify';

function DoctorsList() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    api
      .get('/api/doctors/')
      .then((res) => setDoctors(res.data))
      .catch(() => toast.error('Failed to load doctors'));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this doctor?')) return;

    try {
      await api.delete(`/api/doctors/${id}/`);
      setDoctors((prev) => prev.filter((d) => d.id !== id));
      toast.success('Doctor deleted');
    } catch (err) {
      toast.error('Failed to delete doctor');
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
        Doctors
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
            marginBottom: 12,
            color: '#28a745',
            fontSize: 18,
          }}
        >
          Doctors List
        </h3>

        <div style={{ marginBottom: 10, textAlign: 'right' }}>
          <Link
            to="/doctors/add"
            style={{
              padding: '6px 12px',
              backgroundColor: '#28a745',
              color: '#fff',
              borderRadius: 3,
              textDecoration: 'none',
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            + Add Doctor
          </Link>
        </div>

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
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Name</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Specialization</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Status</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((d) => (
              <tr key={d.id}>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{d.id}</td>

                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>
                  <Link to={`/doctors/${d.id}`} style={{ color: '#007bff', textDecoration: 'none' }}>
  {d.user?.username}
</Link>

                </td>

                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>
                  {d.specialization}
                </td>

                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '3px 8px',
                      borderRadius: 12,
                      backgroundColor:
                        d.status === 'On Leave'
                          ? '#ffc107'
                          : d.status === 'Retired'
                          ? '#6c757d'
                          : '#28a745',
                      color: '#fff',
                      fontSize: 12,
                    }}
                  >
                    {d.status}
                  </span>
                </td>

                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>
                  <button
                    onClick={() => handleDelete(d.id)}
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

                  <Link
                    to={`/doctors/${d.id}/edit`}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 3,
                      backgroundColor: '#28a745',
                      color: '#fff',
                      fontSize: 12,
                      textDecoration: 'none',
                    }}
                  >
                    EDIT
                  </Link>
                </td>
              </tr>
            ))}

            {doctors.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  style={{
                    padding: 12,
                    textAlign: 'center',
                    color: '#777',
                  }}
                >
                  No doctors found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DoctorsList;
