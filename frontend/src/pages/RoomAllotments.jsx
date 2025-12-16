import { useState } from 'react';

const dummyAllotments = [
  {
    id: 1,
    room: '101',
    roomType: 'ICU',
    patientName: 'Dev Patel',
    allotmentDate: '2022-01-07',
    dischargeDate: '2022-01-22',
    doctorName: 'Dr. Vishal',
    status: 'Available',
  },
];

function RoomAllotments() {
  const [allotments] = useState(dummyAllotments);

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
        Allotments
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
          Allotments List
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
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Room</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Room Type</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Patient Name</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Allotment Date</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Discharge Date</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Doctor Name</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Status</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {allotments.map((a) => (
              <tr key={a.id}>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{a.room}</td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{a.roomType}</td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{a.patientName}</td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{a.allotmentDate}</td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{a.dischargeDate}</td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{a.doctorName}</td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '3px 8px',
                      borderRadius: 12,
                      backgroundColor:
                        a.status === 'Available' ? '#28a745' : '#ffc107',
                      color: '#fff',
                      fontSize: 12,
                    }}
                  >
                    {a.status}
                  </span>
                </td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>
                  <button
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
                  <button
                    style={{
                      padding: '4px 10px',
                      border: 'none',
                      borderRadius: 3,
                      backgroundColor: '#28a745',
                      color: '#fff',
                      fontSize: 12,
                      cursor: 'pointer',
                    }}
                  >
                    EDIT
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RoomAllotments;
