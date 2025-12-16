import { useState,useEffect  } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { isAuthenticated } from '../auth';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

useEffect(() => {
  if (isAuthenticated()) {
    navigate('/dashboard');
  }
}, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/api/token/', { username, password });
      localStorage.setItem('access', res.data.access);
      localStorage.setItem('refresh', res.data.refresh);
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid username or password');
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        paddingTop: 40,
      }}
    >
      <div
        style={{
          width: 420,
          padding: 24,
          borderRadius: 4,
          backgroundColor: '#ffffff',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          border: '1px solid #e3e3e3',
        }}
      >
        <h2
          style={{
            margin: '0 0 20px',
            fontSize: 20,
            fontWeight: 600,
            color: '#333',
            textAlign: 'left',
          }}
        >
          Healthcare Portal Login
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 12 }}>
            <label
              style={{
                display: 'block',
                marginBottom: 4,
                fontSize: 13,
                color: '#555',
              }}
            >
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '8px 10px',
                borderRadius: 3,
                border: '1px solid #ccc',
                fontSize: 14,
              }}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label
              style={{
                display: 'block',
                marginBottom: 4,
                fontSize: 13,
                color: '#555',
              }}
            >
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '8px 10px',
                borderRadius: 3,
                border: '1px solid #ccc',
                fontSize: 14,
              }}
            />
          </div>

          {error && (
            <p style={{ color: 'red', marginBottom: 8, fontSize: 13 }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '9px 0',
              backgroundColor: '#007bff',
              color: '#ffffff',
              border: 'none',
              borderRadius: 3,
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
