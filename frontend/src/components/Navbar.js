import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const handleLogout = async () => {
        try {
            const refresh = localStorage.getItem('refresh');
            await api.post('/users/logout/', { refresh });
        } catch (err) {
            console.log("Logout xatosi (local o'chiriladi)");
        } finally {
            localStorage.removeItem('token');
            localStorage.removeItem('refresh');
            navigate('/login');
            window.location.reload();
        }
    };

    return (
        <nav style={styles.nav}>
            <div>
                <Link to="/" style={styles.logoText}>ZD</Link>
            </div>

            <div style={styles.menu}>
                <Link to="/" style={styles.link}>Bosh sahifa</Link>

                {!token ? (
                    <>
                        <Link to="/login" style={styles.link}>Kirish</Link>
                        <Link to="/register" style={styles.linkOutline}>
                            Ro'yxatdan o'tish
                        </Link>
                    </>
                ) : (
                    <button onClick={handleLogout} style={styles.logoutBtn}>
                        Chiqish
                    </button>
                )}
            </div>
        </nav>
    );
}

const styles = {
    nav: {
        position: 'sticky',
        top: 0,
        zIndex: 50,
        height: '64px',
        padding: '0 40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(2,6,23,0.9)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 6px 25px rgba(0,0,0,0.45)',
    },
    logoText: {
        fontSize: '20px',
        fontWeight: 700,
        color: '#e5e7eb',
        textDecoration: 'none',
    },
    menu: {
        display: 'flex',
        gap: '22px',
        alignItems: 'center',
    },
    link: {
        color: '#e5e7eb',
        textDecoration: 'none',
        fontSize: '14px',
        fontWeight: 500,
        transition: '0.3s',
    },
    linkOutline: {
        color: '#c7d2fe',
        border: '1px solid rgba(99,102,241,0.6)',
        padding: '6px 14px',
        borderRadius: '8px',
        textDecoration: 'none',
        fontSize: '14px',
        fontWeight: 500,
    },
    logoutBtn: {
        background: 'linear-gradient(135deg,#ef4444,#dc2626)',
        border: 'none',
        borderRadius: '8px',
        padding: '8px 18px',
        color: '#fff',
        fontWeight: 600,
        cursor: 'pointer',
    }
};

export default Navbar;
