import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';

export default function Auth() {
  const [activeTab, setActiveTab] = useState('signin');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push('/leads');
    }
  }, [user, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (activeTab === 'signup') {
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        setLoading(false);
        return;
      }
      // For demo purposes, we'll just show a message
      setError('Signup feature coming soon! Please use demo accounts below.');
      setLoading(false);
      return;
    }

    const result = await login(formData.email, formData.password);
    
    if (result.success) {
      router.push('/leads');
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const fillDemoAccount = (email, password) => {
    setFormData({
      ...formData,
      email,
      password
    });
  };

  return (
    <>
      <Head>
        <title>Sign In - Mini CRM</title>
        <meta name="description" content="Sign in to your Mini CRM account to manage leads and opportunities." />
      </Head>
      <Layout showNavbar={true}>
        <div className="auth-container">
        <div className="auth-card">
          <h2>Welcome to Mini CRM</h2>
          
          <div className="auth-tabs">
            <div 
              className={`auth-tab ${activeTab === 'signin' ? 'active' : ''}`}
              onClick={() => setActiveTab('signin')}
            >
              Sign In
            </div>
            <div 
              className={`auth-tab ${activeTab === 'signup' ? 'active' : ''}`}
              onClick={() => setActiveTab('signup')}
            >
              Sign Up
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {activeTab === 'signup' && (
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
            )}
            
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
            
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>

            {activeTab === 'signup' && (
              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  className="form-control"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                />
              </div>
            )}

            {error && <div className="error">{error}</div>}
            
            <button 
              type="submit" 
              className="btn btn-primary" 
              disabled={loading}
              style={{ width: '100%', marginTop: '20px' }}
            >
              {loading ? 'Please wait...' : (activeTab === 'signin' ? 'Sign In' : 'Create Account')}
            </button>
          </form>

          <div className="demo-accounts">
            <h4>Demo Accounts</h4>
            <p>
              <strong>Sales Rep:</strong> 
              <button 
                type="button" 
                onClick={() => fillDemoAccount('alice@acme.com', 'password')}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: '#667eea', 
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  marginLeft: '8px'
                }}
              >
                alice@acme.com / password
              </button>
            </p>
            <p>
              <strong>Sales Manager:</strong> 
              <button 
                type="button" 
                onClick={() => fillDemoAccount('bob@acme.com', 'password')}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: '#667eea', 
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  marginLeft: '8px'
                }}
              >
                bob@acme.com / password
              </button>
            </p>
          </div>
        </div>
      </div>
      </Layout>
    </>
  );
}