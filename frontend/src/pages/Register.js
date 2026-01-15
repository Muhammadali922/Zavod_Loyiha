import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

function Register() {
    const [formData, setFormData] = useState({ 
        username: '', 
        email: '', 
        password: '', 
        password2: '' 
    });
    const [loading, setLoading] = useState(false);
    const [animate, setAnimate] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        setTimeout(() => setAnimate(true), 100);
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.password2) {
            alert("Parollar mos kelmadi!");
            return;
        }

        setLoading(true);
        try {
            await api.post('/users/register/', formData);
            alert("Ro'yxatdan muvaffaqiyatli o'tdingiz!");
            navigate('/login');
        } catch (err) {
            const errorData = err.response?.data;
            let errorMsg = "Xatolik yuz berdi!";

            if (errorData) {
                errorMsg = typeof errorData === 'object'
                    ? Object.values(errorData).flat().join('\n')
                    : errorData;
            }
            alert(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.page}>
            <form 
                onSubmit={handleSubmit}
                style={{
                    ...styles.card,
                    transform: animate ? 'translateY(0)' : 'translateY(40px)',
                    opacity: animate ? 1 : 0
                }}
            >
                <h2 style={styles.title}>Create account</h2>
                <p style={styles.subtitle}>Fill the form to get started</p>

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    style={styles.input}
                />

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

                <input
                    type="password"
                    name="password2"
                    placeholder="Confirm password"
                    value={formData.password2}
                    onChange={handleChange}
                    required
                    style={styles.input}
                />

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        ...styles.button,
                        opacity: loading ? 0.7 : 1
                    }}
                >
                    {loading ? "Creating..." : "Register"}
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
    card: {
        width: '400px',
        padding: '48px 42px',
        borderRadius: '18px',
        background: '#ffffff',
        boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
        textAlign: 'center',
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
        marginBottom: '16px',
        borderRadius: '10px',
        border: '1px solid #cbd5f5',
        fontSize: '15px',
        outline: 'none',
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
        marginTop: '10px',
    }
};

export default Register;
