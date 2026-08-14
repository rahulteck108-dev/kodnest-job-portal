import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { API_URL } from '../data/constants';
import '../index.css';

const ForgotPassword = () => {
    const [identifier, setIdentifier] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleReset = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsLoading(true);
        
        try {
            const response = await fetch(`${API_URL}/auth/reset-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ identifier, newPassword })
            });
            const data = await response.json();

            if (response.ok) {
                setSuccess('Password reset successfully! Redirecting to login...');
                setTimeout(() => {
                    navigate('/login');
                }, 2500);
            } else {
                setError(data.error || 'Password reset failed');
                setIsLoading(false);
            }
        } catch (error) {
            setError('Server connection failed. Please ensure the backend is running.');
            setIsLoading(false);
        }
    };

    const inputStyle = { 
        width: '100%', 
        padding: '0.9rem 1rem', 
        borderRadius: '10px', 
        border: '1px solid #e2e8f0', 
        background: '#f8fafc',
        outline: 'none', 
        fontSize: '0.95rem', 
        color: '#0f172a',
        transition: 'all 0.2s',
        boxSizing: 'border-box'
    };

    return (
        <div style={{ 
            background: 'radial-gradient(circle at 10% 20%, rgb(239, 246, 255) 0%, rgb(219, 234, 254) 90%)',
            minHeight: '100vh', 
            display: 'flex', 
            flexDirection: 'column',
            fontFamily: "'Inter', sans-serif" 
        }}>
            <Navbar />
            
            <main style={{ 
                flex: 1, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                padding: '3rem 5%', 
                gap: '4rem', 
                flexWrap: 'wrap' 
            }}>
                {/* Left Side: Modern Image and Copy */}
                <div style={{ 
                    flex: '1 1 450px', 
                    display: 'flex', 
                    flexDirection: 'column',
                    justifyContent: 'center', 
                    alignItems: 'center',
                    padding: '2rem 0'
                }}>
                    <div style={{
                        textAlign: 'center',
                        marginBottom: '3rem'
                    }}>
                        <h2 style={{ 
                            fontSize: '3.5rem', 
                            fontWeight: 800, 
                            color: '#1e293b', 
                            lineHeight: 1.1,
                            marginBottom: '1rem',
                            letterSpacing: '-1px'
                        }}>
                            Recover <br/>
                            <span style={{ 
                                background: 'linear-gradient(to right, #2563eb, #9333ea)', 
                                WebkitBackgroundClip: 'text', 
                                color: 'transparent' 
                            }}>Access!</span>
                        </h2>
                        <p style={{ color: '#475569', fontSize: '1.15rem', maxWidth: '420px', margin: '0 auto', lineHeight: 1.6 }}>
                            Don't worry, it happens to the best of us. Set a new password to regain access to your account.
                        </p>
                    </div>
                    
                    <div style={{ 
                        position: 'relative', 
                        width: '100%', 
                        maxWidth: '550px', 
                        display: 'flex', 
                        justifyContent: 'center',
                        animation: 'float 6s ease-in-out infinite'
                    }}>
                        <img 
                            src="/login_illustration.png" 
                            alt="Reset password" 
                            style={{ 
                                width: '100%', 
                                height: 'auto', 
                                objectFit: 'contain', 
                                zIndex: 10, 
                                filter: 'drop-shadow(0 25px 35px rgba(0,0,0,0.1))',
                                borderRadius: '24px'
                            }} 
                        />
                        {/* Decorative background blob */}
                        <div style={{
                            position: 'absolute',
                            top: '5%',
                            left: '5%',
                            right: '5%',
                            bottom: '5%',
                            background: 'linear-gradient(135deg, rgba(37,99,235,0.3), rgba(147,51,234,0.3))',
                            filter: 'blur(50px)',
                            borderRadius: '50%',
                            zIndex: 1
                        }}></div>
                    </div>
                </div>

                {/* Right Side: Premium Form Card */}
                <div style={{ 
                    flex: '1 1 450px', 
                    display: 'flex', 
                    justifyContent: 'center', 
                    flexDirection: 'column', 
                    maxWidth: '480px',
                    position: 'relative',
                    zIndex: 20
                }}>
                    <div style={{ 
                        background: 'rgba(255, 255, 255, 0.85)', 
                        backdropFilter: 'blur(20px)',
                        borderRadius: '24px', 
                        padding: '3rem', 
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255,255,255,0.6) inset', 
                        border: '1px solid rgba(255,255,255,0.5)' 
                    }}>
                        
                        <div style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
                            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>Reset Password</h1>
                            <p style={{ color: '#64748b', fontSize: '1rem' }}>Enter your email or phone and a new password.</p>
                        </div>

                        {error && (
                            <div style={{ padding: '1rem', background: '#fef2f2', color: '#ef4444', borderRadius: '12px', fontSize: '0.95rem', marginBottom: '1.5rem', border: '1px solid #fee2e2', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <i className="fas fa-exclamation-circle"></i> {error}
                            </div>
                        )}
                        {success && (
                            <div style={{ padding: '1rem', background: '#f0fdf4', color: '#16a34a', borderRadius: '12px', fontSize: '0.95rem', marginBottom: '1.5rem', border: '1px solid #dcfce3', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <i className="fas fa-check-circle"></i> {success}
                            </div>
                        )}

                        <form onSubmit={handleReset} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: '#334155', marginBottom: '0.5rem' }}>Email or Mobile Number</label>
                                <input 
                                    type="text"
                                    required 
                                    placeholder="jane@example.com or +1 555-0000"
                                    value={identifier}
                                    onChange={(e) => setIdentifier(e.target.value)}
                                    style={inputStyle}
                                    onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                    onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: '#334155', marginBottom: '0.5rem' }}>New Password</label>
                                <div style={{ position: 'relative' }}>
                                    <input 
                                        type={showPassword ? 'text' : 'password'}
                                        required 
                                        placeholder="••••••••••••••••"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        style={{...inputStyle, letterSpacing: showPassword ? 'normal' : '2px'}}
                                        onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                        onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                    />
                                    <button 
                                        type="button" 
                                        onClick={() => setShowPassword(!showPassword)}
                                        style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '1rem', padding: '0' }}
                                    >
                                        <i className={`fa ${showPassword ? 'fa-eye' : 'fa-eye-slash'}`}></i>
                                    </button>
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                disabled={isLoading}
                                style={{ 
                                    width: '100%', 
                                    padding: '1rem', 
                                    borderRadius: '12px', 
                                    background: 'linear-gradient(to right, #2563eb, #7c3aed)', 
                                    color: 'white', 
                                    border: 'none', 
                                    fontSize: '1.05rem', 
                                    fontWeight: 700, 
                                    cursor: 'pointer', 
                                    marginTop: '1rem', 
                                    transition: 'all 0.3s ease',
                                    boxShadow: '0 10px 15px -3px rgba(37, 99, 235, 0.3)',
                                    opacity: isLoading ? 0.7 : 1,
                                    transform: isLoading ? 'scale(0.98)' : 'scale(1)'
                                }}
                                onMouseOver={(e) => !isLoading && (e.currentTarget.style.transform = 'translateY(-2px)')}
                                onMouseOut={(e) => !isLoading && (e.currentTarget.style.transform = 'translateY(0)')}
                            >
                                {isLoading ? <i className="fa fa-spinner fa-spin"></i> : 'Reset Password'}
                            </button>
                            
                            <div style={{ textAlign: 'center', fontSize: '0.95rem', color: '#64748b', marginTop: '1.5rem' }}>
                                Back to <Link to="/login" style={{ color: '#2563eb', fontWeight: 700, textDecoration: 'none' }}>Log In</Link>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
            
            <style>
                {`
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                    100% { transform: translateY(0px); }
                }
                `}
            </style>
        </div>
    );
};

export default ForgotPassword;
