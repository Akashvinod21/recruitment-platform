import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';
import '../index.css';
import { toast } from 'react-toastify';

export default function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/api/profile')
      .then(res => setUser(res.data))
      .catch(err => {
        console.error(err);
        navigate('/login');
      });
  }, [navigate]);

  const handleLogout = async () => {
    const refreshToken = localStorage.getItem('refreshToken');
    await api.post('/auth/logout', { token: refreshToken });
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    navigate('/login');
    toast.info('You have logged out');
  };

  if (!user) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;

  return (
    <div className="auth-container">
      <h2>Welcome, {user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>
      <button 
        onClick={handleLogout} 
        style={{ backgroundColor: '#dc3545', marginTop: '20px', width: '100%' }}
      >
        Logout
      </button>
    </div>
  );
}