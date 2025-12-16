import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { toast } from 'react-toastify';

function PatientsList() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    api.get('/api/patients/').then((res) => setPatients(res.data));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this patient?')) return;

    try {
      await api.delete(`/api/patients/${id}/`);
      setPatients((prev) => prev.filter((p) => p.id !== id));
      toast.success('Patient deleted');
    } catch (err) {
      toast.error('Failed to delete patient');
    }
  };

  return (
    <div>
      {/* Blue section title bar */}
      <h2
        style={{
          margin: '0 0 12px',
          color: '#fff',
          background: '#23527c',
          padding: '10px 16px',
          borderRadius: 3,
        }}
      >
        Patients
      </h2>

      {/* White card */}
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
          Patients List
        </h3>

        {/* Add Patient button */}
        <div style={{ marginBottom: 10, textAlign: 'right' }}>
          <Link
            to="/patients/add"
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
            + Add Patient
          </Link>
        </div>

        {/* Table */}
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
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Patient Name</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Date Of Birth</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Status</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id}>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{p.id}</td>

                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>
                  <Link
                    to={`/patients/${p.id}`}
                    style={{ color: '#007bff', textDecoration: 'none' }}
                  >
                    {p.user?.username}
                  </Link>
                </td>

                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>
                  {p.date_of_birth}
                </td>

<td style={{ padding: 8, border: '1px solid #e3e3e3' }}>
  <span
    style={{
      display: 'inline-block',
      padding: '3px 8px',
      borderRadius: 12,
      backgroundColor:
        p.status === 'Completed'
          ? '#28a745'    // green
          : p.status === 'Cancelled'
          ? '#dc3545'    // red
          : '#ffc107',   // default yellow for Active/others
      color: '#fff',
      fontSize: 12,
    }}
  >
    {p.status}
  </span>
</td>


                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>
                  <button
                    onClick={() => handleDelete(p.id)}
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
                    to={`/patients/${p.id}/edit`}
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

            {patients.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  style={{
                    padding: 12,
                    textAlign: 'center',
                    color: '#777',
                  }}
                >
                  No patients found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PatientsList;
