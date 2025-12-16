import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

function PatientDetails() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    api
      .get(`/api/patients/${id}/`)
      .then((res) => setPatient(res.data))
      .catch(() => setPatient(null));
  }, [id]);

  if (!patient) {
    return <p>Loading...</p>;
  }

  const rows = [
    ['Name', patient.user?.username || '-'],
    ['Date Of Birth', patient.date_of_birth || '-'],
    ['Gender', 'Male'],
    ['Address', patient.medical_history || '-'],
    ['Phone', '-'],
    ['Email', patient.user?.email || '-'],
  ];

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
        Patient Details
      </h2>

      <div style={{ display: 'flex', gap: 16 }}>
        {/* Left card: details */}
        <div
          style={{
            flex: 1,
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
            Patient Details
          </h3>

          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: 14,
            }}
          >
            <tbody>
              {rows.map(([label, value]) => (
                <tr key={label}>
                  <td
                    style={{
                      width: '40%',
                      padding: 8,
                      border: '1px solid #e3e3e3',
                      backgroundColor: '#f9f9f9',
                      fontWeight: 600,
                    }}
                  >
                    {label}
                  </td>
                  <td
                    style={{
                      padding: 8,
                      border: '1px solid #e3e3e3',
                    }}
                  >
                    {value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: 12 }}>
            <Link
              to={`/patients/${id}/edit`}
              style={{
                padding: '6px 12px',
                marginRight: 8,
                backgroundColor: '#28a745',
                color: '#fff',
                borderRadius: 3,
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              Edit Patient
            </Link>
            <Link
              to="/patients"
              style={{
                padding: '6px 12px',
                backgroundColor: '#6c757d',
                color: '#fff',
                borderRadius: 3,
                textDecoration: 'none',
                fontSize: 13,
              }}
            >
              Back to List
            </Link>
          </div>
        </div>

        {/* Right card: visits placeholder */}
        <div
          style={{
            flex: 1,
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
            Patient Visits
          </h3>

          <p style={{ color: '#777', fontSize: 14 }}>No visits data yet.</p>
        </div>
      </div>
    </div>
  );
}

export default PatientDetails;
