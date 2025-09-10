import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';

export default function Profile() {
  const { user, token, refreshUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    }
  }, [user]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    // Basic validation
    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      setError('New passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.newPassword && !formData.currentPassword) {
      setError('Current password is required to change password');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword
        })
      });

      if (response.ok) {
        const updatedUser = await response.json();
        setMessage('Profile updated successfully!');
        setEditing(false);
        
        // Update localStorage with new user data
        localStorage.setItem('user', JSON.stringify(updatedUser));
        // Refresh user data in context
        refreshUser();
        
        // Reset password fields
        setFormData({
          ...formData,
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to update profile');
      }
    } catch (error) {
      setError('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  if (!user) {
    return (
      <Layout>
        <div>Please log in to view your profile.</div>
      </Layout>
    );
  }

  return (
    <>
      <Head>
        <title>Profile - Mini CRM</title>
        <meta name="description" content="Manage your profile settings and account information." />
      </Head>
      <Layout>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
            <h2>My Profile</h2>
            {!editing && (
              <button 
                onClick={() => setEditing(true)} 
                className="btn btn-primary"
              >
                Edit Profile
              </button>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
            <div className="profile-avatar" style={{
              width: '80px',
              height: '80px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '32px',
              color: 'white',
              fontWeight: '600',
              marginRight: '20px'
            }}>
              {getInitials(user.name)}
            </div>
            <div>
              <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>{user.name}</h3>
              <p style={{ margin: '0 0 4px 0', color: '#666' }}>{user.email}</p>
              <span style={{
                background: user.role === 'manager' ? '#28a745' : '#007bff',
                color: 'white',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '600',
                textTransform: 'capitalize'
              }}>
                {user.role}
              </span>
            </div>
          </div>

          {editing ? (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <hr style={{ margin: '30px 0', border: 'none', borderTop: '1px solid #dee2e6' }} />
              
              <h4 style={{ marginBottom: '20px', color: '#333' }}>Change Password (Optional)</h4>

              <div className="form-group">
                <label>Current Password</label>
                <input
                  type="password"
                  name="currentPassword"
                  className="form-control"
                  value={formData.currentPassword}
                  onChange={handleInputChange}
                  placeholder="Enter current password to change"
                />
              </div>

              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  className="form-control"
                  value={formData.newPassword}
                  onChange={handleInputChange}
                  placeholder="Enter new password"
                />
              </div>

              <div className="form-group">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  className="form-control"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Confirm new password"
                />
              </div>

              {error && <div className="error" style={{ marginBottom: '16px' }}>{error}</div>}
              {message && <div className="success" style={{ marginBottom: '16px' }}>{message}</div>}

              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Updating...' : 'Update Profile'}
                </button>
                <button 
                  type="button" 
                  onClick={() => {
                    setEditing(false);
                    setError('');
                    setMessage('');
                    setFormData({
                      name: user.name,
                      email: user.email,
                      currentPassword: '',
                      newPassword: '',
                      confirmPassword: ''
                    });
                  }}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div>
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ marginBottom: '12px', color: '#333' }}>Account Information</h4>
                <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '8px' }}>
                  <div style={{ marginBottom: '12px' }}>
                    <strong>Name:</strong> {user.name}
                  </div>
                  <div style={{ marginBottom: '12px' }}>
                    <strong>Email:</strong> {user.email}
                  </div>
                  <div style={{ marginBottom: '12px' }}>
                    <strong>Role:</strong> <span style={{ textTransform: 'capitalize' }}>{user.role}</span>
                  </div>
                  <div>
                    <strong>Account Status:</strong> <span style={{ color: '#28a745' }}>Active</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 style={{ marginBottom: '12px', color: '#333' }}>Permissions</h4>
                <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '8px' }}>
                  {user.role === 'rep' ? (
                    <ul style={{ margin: 0, paddingLeft: '20px' }}>
                      <li>Manage your own leads</li>
                      <li>Convert leads to opportunities</li>
                      <li>Update your opportunities</li>
                      <li>View your sales pipeline</li>
                    </ul>
                  ) : (
                    <ul style={{ margin: 0, paddingLeft: '20px' }}>
                      <li>View all team leads and opportunities</li>
                      <li>Manage team sales pipeline</li>
                      <li>Update any lead or opportunity</li>
                      <li>Access team performance data</li>
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </Layout>
    </>
  );
}