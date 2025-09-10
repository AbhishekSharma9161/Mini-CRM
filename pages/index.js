import { useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/leads');
    }
  }, [user, loading, router]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (user) {
    return <div>Redirecting...</div>;
  }

  return (
    <>
      <Head>
        <title>Mini CRM - Transform Your Sales Process</title>
        <meta name="description" content="Streamline lead management, track opportunities, and boost your team's productivity with our powerful CRM solution." />
      </Head>
      <Layout>
        {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Transform Your Sales Process</h1>
          <p>
            Streamline lead management, track opportunities, and boost your team's 
            productivity with our powerful CRM solution designed for modern sales teams.
          </p>
          <div className="hero-buttons">
            <button 
              onClick={() => router.push('/auth')} 
              className="btn btn-lg"
              style={{ background: 'white', color: '#667eea' }}
            >
              Get Started Free
            </button>
            <button 
              onClick={() => router.push('/auth')} 
              className="btn btn-lg btn-outline"
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>Everything You Need to Succeed</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Lead Management</h3>
              <p>Capture, organize, and nurture leads with our intuitive lead management system. Never lose track of potential customers again.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Opportunity Tracking</h3>
              <p>Convert leads into opportunities and track them through your sales pipeline with customizable stages and values.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔐</div>
              <h3>Role-Based Access</h3>
              <p>Secure access control with different permission levels for sales reps and managers to maintain data integrity.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Real-time Insights</h3>
              <p>Get instant visibility into your sales pipeline with real-time updates and comprehensive reporting features.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>Built with modern technology for blazing-fast performance and seamless user experience across all devices.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Beautiful Interface</h3>
              <p>Clean, intuitive design that your team will love to use. No complex training required - just pure productivity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>500+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat-item">
              <h3>98%</h3>
              <p>Customer Satisfaction</p>
            </div>
            <div className="stat-item">
              <h3>24/7</h3>
              <p>Support Available</p>
            </div>
            <div className="stat-item">
              <h3>50%</h3>
              <p>Increase in Sales</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Boost Your Sales?</h2>
          <p>Join thousands of sales teams who trust Mini CRM to manage their pipeline and close more deals.</p>
          <button 
            onClick={() => router.push('/auth')} 
            className="btn btn-lg btn-primary"
          >
            Start Your Free Trial
          </button>
        </div>
      </section>
      </Layout>
    </>
  );
}