import { useEffect, useState } from 'react';
import api from '../api';

function Dashboard() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api
      .get('/api/dashboard-content/')
      .then((res) => setItems(res.data))
      .catch(() => setItems([]));
  }, []);

  const content = items[0]; // first (or only) record

  if (!content) {
    return <p>Dashboard content not configured yet.</p>;
  }

  const imageUrl = content.image
    ? `${content.image}`
    : null;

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
        Dashboard
      </h2>

      <div
        style={{
          display: 'flex',
          gap: 20,
          alignItems: 'stretch',
        }}
      >
        {imageUrl && (
          <div style={{ flex: 1 }}>
            <img
              src={imageUrl}
              alt={content.title}
              style={{
                width: '100%',
                borderRadius: 4,
                objectFit: 'cover',
                maxHeight: 260,
              }}
            />
          </div>
        )}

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
          <h3 style={{ marginTop: 0, marginBottom: 8, fontSize: 22 }}>
            {content.title}
          </h3>
          {content.subtitle && (
            <p style={{ marginTop: 0, marginBottom: 10, color: '#666' }}>
              {content.subtitle}
            </p>
          )}
          <p style={{ whiteSpace: 'pre-line', fontSize: 14, color: '#444' }}>
            {content.body}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
