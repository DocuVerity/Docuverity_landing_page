import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ShieldCheck,
  Menu,
  X,
  LogOut,
  Award,
  Users,
  PlusCircle,
  FileCheck2,
  ArrowRight,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import BrandMark from './BrandMark';
import { useAuth } from '../lib/auth';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isAdmin = profile?.role === 'admin';

  // Automatically close mobile menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" to="/" aria-label="DocuVerity home" onClick={() => setMenuOpen(false)}>
            <BrandMark />
            <span className="brand-copy">
              <strong>DocuVerity</strong>
              <small>Automotive Verification Platform</small>
            </span>
          </Link>

          <button
            className="mobile-menu-button"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {/* Main landing links */}
            <Link to={isHome ? '#capabilities' : '/#capabilities'} onClick={() => setMenuOpen(false)}>
              Capabilities
            </Link>
            <Link to={isHome ? '#workflow' : '/#workflow'} onClick={() => setMenuOpen(false)}>
              Workflow
            </Link>
            <Link to={isHome ? '#performance' : '/#performance'} onClick={() => setMenuOpen(false)}>
              Performance
            </Link>
            <Link to={isHome ? '#use-cases' : '/#use-cases'} onClick={() => setMenuOpen(false)}>
              Use cases
            </Link>

            {/* Quick Demo link */}
            <Link
              to="/sample"
              onClick={() => setMenuOpen(false)}
              className="demo-nav-link"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                color: 'var(--copper)',
                fontWeight: '700',
              }}
            >
              <span>Demo Credential</span>
              <span className="px-1.5 py-0.5 text-[10px] uppercase font-mono font-bold bg-[#EBF2FE] text-[#2563EB] rounded">
                Live
              </span>
            </Link>

            {/* Authenticated Links in Nav */}
            {user && isAdmin && (
              <>
                <Link to="/admin" onClick={() => setMenuOpen(false)}>
                  Admin Registry
                </Link>
                <Link to="/admin/members" onClick={() => setMenuOpen(false)}>
                  Members
                </Link>
                <Link to="/admin/new" onClick={() => setMenuOpen(false)}>
                  Issue Certificate
                </Link>
              </>
            )}

            {user && !isAdmin && (
              <Link to="/my-certificates" onClick={() => setMenuOpen(false)}>
                My Certificates
              </Link>
            )}

            {/* Mobile Auth button */}
            <div className="mobile-contact">
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    handleLogout();
                  }}
                  className="button button-quiet"
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                >
                  <LogOut size={16} /> Sign Out ({profile?.name || user.email})
                </button>
              ) : (
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="button button-primary"
                    style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                  >
                    Login to Portal <ArrowRight size={16} />
                  </Link>
                  <Link
                    to="/sample"
                    onClick={() => setMenuOpen(false)}
                    className="button button-quiet"
                    style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '13px' }}
                  >
                    View Sample Certificate
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* Desktop Auth Section */}
          <div className="desktop-contact" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link
              to="/sample"
              className="button button-quiet"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12px',
                padding: '7px 12px',
                borderColor: '#DCE5F5',
              }}
              title="Inspect valid, revoked, and invalid certificate previews"
            >
              <Award size={14} className="text-[#2563EB]" />
              <span>Demo Certs</span>
            </Link>

            {user ? (
              <>
                {isAdmin ? (
                  <Link
                    to="/admin"
                    className="button button-quiet"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}
                  >
                    <Award size={15} /> Admin Console
                  </Link>
                ) : (
                  <Link
                    to="/my-certificates"
                    className="button button-quiet"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}
                  >
                    <FileCheck2 size={15} /> My Certificates
                  </Link>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="button button-quiet"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', padding: '8px 12px' }}
                  title="Sign Out"
                >
                  <LogOut size={15} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="button button-primary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                Login <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Menu Backdrop */}
      {menuOpen && (
        <div
          className="mobile-menu-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
