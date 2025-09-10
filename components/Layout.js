import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children, showNavbar = true }) {
  const { user, logout, loggingOut } = useAuth();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogoClick = () => {
    if (user) {
      router.push('/leads');
    } else {
      router.push('/');
    }
  };

  const handleHomeClick = () => {
    router.push('/');
    setMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  if (!showNavbar) {
    return <div>{children}</div>;
  }

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-content">
          <div className="navbar-brand" onClick={handleLogoClick}>
            <div className="navbar-icon">📊</div>
            <span>Mini CRM</span>
          </div>
          
          {user ? (
            <>
              {/* Desktop Navigation */}
              <div className="navbar-nav navbar-nav-desktop">
                <Link href="/leads" onClick={handleNavClick}>Leads</Link>
                <Link href="/opportunities" onClick={handleNavClick}>Opportunities</Link>
              </div>
              
              {/* Desktop Profile */}
              <div className="navbar-profile navbar-profile-desktop">
                <button 
                  onClick={handleHomeClick} 
                  className="btn btn-sm"
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    border: '1px solid rgba(255,255,255,0.3)',
                    marginRight: '16px'
                  }}
                >
                  🏠 Home
                </button>
                <div className="profile-info">
                  <div className="profile-name">{user.name}</div>
                  <div className="profile-role">{user.role}</div>
                </div>
                <div 
                  className="profile-avatar"
                  onClick={() => { router.push('/profile'); handleNavClick(); }}
                  style={{ cursor: 'pointer' }}
                  title="View Profile"
                >
                  {getInitials(user.name)}
                </div>
                <button 
                  onClick={logout} 
                  disabled={loggingOut}
                  className="btn btn-sm" 
                  style={{
                    background: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    border: '1px solid rgba(255,255,255,0.3)',
                    opacity: loggingOut ? 0.6 : 1
                  }}
                >
                  {loggingOut ? 'Logging out...' : 'Logout'}
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button 
                className="mobile-menu-btn"
                onClick={toggleMobileMenu}
                aria-label="Toggle mobile menu"
              >
                <span className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}>
                  <span></span>
                  <span></span>
                  <span></span>
                </span>
              </button>

              {/* Mobile Menu */}
              <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
                <div className="mobile-menu-header">
                  <div className="mobile-profile">
                    <div 
                      className="profile-avatar"
                      onClick={() => { router.push('/profile'); handleNavClick(); }}
                      style={{ cursor: 'pointer' }}
                    >
                      {getInitials(user.name)}
                    </div>
                    <div>
                      <div className="profile-name">{user.name}</div>
                      <div className="profile-role">{user.role}</div>
                    </div>
                  </div>
                </div>
                <div className="mobile-menu-nav">
                  <Link href="/leads" onClick={handleNavClick}>📋 Leads</Link>
                  <Link href="/opportunities" onClick={handleNavClick}>🎯 Opportunities</Link>
                  <Link href="/profile" onClick={handleNavClick}>👤 Profile</Link>
                  <button onClick={handleHomeClick} className="mobile-nav-btn">
                    🏠 Home
                  </button>
                  <button 
                    onClick={() => { logout(); handleNavClick(); }} 
                    disabled={loggingOut}
                    className="mobile-nav-btn logout-btn"
                  >
                    {loggingOut ? '⏳ Logging out...' : '🚪 Logout'}
                  </button>
                </div>
              </div>

              {/* Mobile Menu Overlay */}
              {mobileMenuOpen && (
                <div 
                  className="mobile-menu-overlay"
                  onClick={() => setMobileMenuOpen(false)}
                />
              )}
            </>
          ) : (
            <>
              <div className="navbar-nav">
                <Link href="/auth">Sign In</Link>
              </div>
            </>
          )}
        </div>
      </nav>
      <div className={user ? "container" : ""}>
        {children}
      </div>
    </div>
  );
}