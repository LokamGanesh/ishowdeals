import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, LogOut, User } from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    const [imgError, setImgError] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('username');
        navigate('/login');
    };

    return (
        <nav style={{
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            padding: '12px 40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 2px 15px rgba(0,0,0,0.03)',
            borderBottom: '1px solid #f0f0f0'
        }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
                {!imgError ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <img
                            src="/logo.png"
                            alt="IShowDeals"
                            style={{ height: '50px', objectFit: 'contain' }}
                            onError={() => setImgError(true)}
                        />
                        {/* Always show text as requested */}
                        <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#E53935', letterSpacing: '-0.5px' }}>
                            ISHOW<span style={{ color: 'var(--primary)' }}>DEALS</span>
                        </span>
                    </div>
                ) : (
                    <>
                        <div style={{
                            width: '38px',
                            height: '38px',
                            background: 'var(--primary)',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#fff'
                        }}>
                            <ShoppingBag size={20} />
                        </div>
                        <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#E53935', letterSpacing: '-0.5px' }}>
                            ISHOW<span style={{ color: 'var(--primary)' }}>DEALS</span>
                        </span>
                    </>
                )}
            </Link>

            <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                <Link to="/" style={{
                    fontWeight: 600,
                    color: location.pathname === '/' ? 'var(--primary)' : '#555',
                    fontSize: '1rem'
                }}>
                    Home
                </Link>

                {token ? (
                    <>
                        <Link to={role === 'admin' ? '/admin' : '/dashboard'} style={{
                            fontWeight: 600,
                            color: location.pathname.includes('dashboard') || location.pathname.includes('admin') ? 'var(--primary)' : '#555',
                            fontSize: '1rem'
                        }}>
                            Dashboard
                        </Link>
                        <button onClick={handleLogout} className="btn-outline" style={{
                            padding: '8px 24px',
                            fontSize: '0.9rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}>
                            <LogOut size={16} /> Logout
                        </button>
                    </>
                ) : (
                    <Link to="/login" className="btn-primary" style={{ textDecoration: 'none', borderRadius: '50px', padding: '10px 28px', boxShadow: '0 4px 15px rgba(76, 175, 80, 0.3)' }}>
                        <User size={18} style={{ marginRight: '8px' }} /> Sign In
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
