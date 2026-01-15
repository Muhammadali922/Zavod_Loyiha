import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [animate, setAnimate] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        setTimeout(() => setAnimate(true), 100);
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { data } = await api.post('/users/login/', formData);

            localStorage.setItem('token', data.access);
            localStorage.setItem('refresh', data.refresh);

            navigate('/');
            window.location.reload();
        } catch (err) {
            alert("Email yoki parol noto'g'ri!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.page}>
            <div style={styles.bgBlur}></div>

            <form 
                onSubmit={handleLogin} 
                style={{
                    ...styles.card,
                    transform: animate ? 'translateY(0)' : 'translateY(40px)',
                    opacity: animate ? 1 : 0
                }}
            >
                <h2 style={styles.title}>Sign in</h2>
                <p style={styles.subtitle}>Continue to your dashboard</p>

                <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={styles.input}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    style={styles.input}
                />

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        ...styles.button,
                        opacity: loading ? 0.65 : 1
                    }}
                >
                    {loading ? "Signing in..." : "Login"}
                </button>
            </form>
        </div>
    );
}

const styles = {
    page: {
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#f9fafb',
        fontFamily: 'Inter, system-ui, sans-serif',
    },

    bgBlur: {
        position: 'absolute',
        width: '500px',
        height: '500px',
        background: 'linear-gradient(135deg, #6366f1, #22d3ee)',
        filter: 'blur(140px)',
        opacity: 0.35,
    },
    card: {
        width: '380px',
        padding: '48px 42px',
        borderRadius: '18px',
        background: 'rgba(255,255,255,0.96)',
        boxShadow: '0 30px 80px rgba(0,0,0,0.55)',
        textAlign: 'center',
        zIndex: 2,
        transition: '0.6s ease',
    },
    title: {
        fontSize: '28px',
        fontWeight: '700',
        color: '#020617',
        marginBottom: '6px',
    },
    subtitle: {
        fontSize: '14px',
        color: '#475569',
        marginBottom: '34px',
    },
    input: {
        width: '100%',
        padding: '14px',
        marginBottom: '18px',
        borderRadius: '10px',
        border: '1px solid #cbd5f5',
        fontSize: '15px',
        outline: 'none',
        transition: '0.25s',
    },
    button: {
        width: '100%',
        padding: '14px',
        borderRadius: '10px',
        border: 'none',
        background: 'linear-gradient(135deg, #4f46e5, #2563eb)',
        color: '#fff',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: '0.3s',
    }
};

export default Login;
