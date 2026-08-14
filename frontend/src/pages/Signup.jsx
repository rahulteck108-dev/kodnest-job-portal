import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { API_URL } from '../data/constants';
import '../index.css';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        
        if (password.length < 8) {
            setError("Password must be at least 8 characters long.");
            return;
        }

        const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;
        if (!specialCharRegex.test(password)) {
            setError("Password must contain at least one special character (e.g., @, #, $, etc.).");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setIsLoading(true);

        try {
            const formData = new FormData();
            formData.append('name', name);
            formData.append('email', email);
            formData.append('password', password);
            if (phone) formData.append('phone', phone);

            const response = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                body: formData // Browser sets Content-Type automatically for FormData
            });
            const data = await response.json();

            if (response.ok) {
                setSuccess('Registration successful! Redirecting to login...');
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            } else {
                setError(data.error || 'Registration failed');
                setIsLoading(false);
            }
        } catch (err) {
            setError('Server connection failed. Please ensure the backend is running.');
            setIsLoading(false);
        }
    };

    const inputStyle = { 
        width: '100%', 
        padding: '0.8rem 1rem', 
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
                            Unlock Your <br/>
                            <span style={{ 
                                background: 'linear-gradient(to right, #2563eb, #9333ea)', 
                                WebkitBackgroundClip: 'text', 
                                color: 'transparent' 
                            }}>Career Potential</span>
                        </h2>
                        <p style={{ color: '#475569', fontSize: '1.15rem', maxWidth: '420px', margin: '0 auto', lineHeight: 1.6 }}>
                            Join thousands of professionals finding their dream jobs. Registration is fast and completely free.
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
                            src="/signup_illustration.png" 
                            alt="Join our platform" 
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
                    maxWidth: '500px',
                    position: 'relative',
                    zIndex: 20
                }}>
                    <div style={{ 
                        background: 'rgba(255, 255, 255, 0.85)', 
                        backdropFilter: 'blur(20px)',
                        borderRadius: '24px', 
                        padding: '2.5rem', 
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255,255,255,0.6) inset', 
                        border: '1px solid rgba(255,255,255,0.5)' 
                    }}>
                        
                        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                            <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>Create Account</h1>
                            <p style={{ color: '#64748b', fontSize: '0.95rem' }}>Start your journey with us today.</p>
                        </div>

                        {error && (
                            <div style={{ padding: '1rem', background: '#fef2f2', color: '#ef4444', borderRadius: '12px', fontSize: '0.9rem', marginBottom: '1.5rem', border: '1px solid #fee2e2', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <i className="fas fa-exclamation-circle"></i> {error}
                            </div>
                        )}
                        {success && (
                            <div style={{ padding: '1rem', background: '#f0fdf4', color: '#16a34a', borderRadius: '12px', fontSize: '0.9rem', marginBottom: '1.5rem', border: '1px solid #dcfce3', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <i className="fas fa-check-circle"></i> {success}
                            </div>
                        )}

                        <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '0.4rem' }}>Full Name</label>
                                    <input 
                                        type="text" required placeholder="Jane Doe" value={name} onChange={(e) => setName(e.target.value)}
                                        style={inputStyle}
                                        onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                        onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                    />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '0.4rem' }}>Email Address</label>
                                    <input 
                                        type="email" required placeholder="jane@example.com" value={email} onChange={(e) => setEmail(e.target.value)}
                                        style={inputStyle}
                                        onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                        onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                    />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '0.4rem' }}>Phone Number</label>
                                <input 
                                    type="tel" placeholder="+1 (555) 000-0000" value={phone} onChange={(e) => setPhone(e.target.value)}
                                    style={inputStyle}
                                    onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                    onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '0.4rem' }}>Password</label>
                                <div style={{ position: 'relative' }}>
                                    <input 
                                        type={showPassword ? 'text' : 'password'}
                                        required 
                                        placeholder="Min. 8 characters"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        style={inputStyle}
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

                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '0.4rem' }}>Confirm Password</label>
                                <div style={{ position: 'relative' }}>
                                    <input 
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        required 
                                        placeholder="Min. 8 characters"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        style={inputStyle}
                                        onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                        onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                    />
                                    <button 
                                        type="button" 
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '1rem', padding: '0' }}
                                    >
                                        <i className={`fa ${showConfirmPassword ? 'fa-eye' : 'fa-eye-slash'}`}></i>
                                    </button>
                                </div>
                            </div>



                            <button 
                                type="submit" 
                                disabled={isLoading}
                                style={{ 
                                    width: '100%', 
                                    padding: '0.9rem', 
                                    borderRadius: '12px', 
                                    background: 'linear-gradient(to right, #2563eb, #7c3aed)', 
                                    color: 'white', 
                                    border: 'none', 
                                    fontSize: '1rem', 
                                    fontWeight: 700, 
                                    cursor: 'pointer', 
                                    marginTop: '0.5rem', 
                                    transition: 'all 0.3s ease',
                                    boxShadow: '0 10px 15px -3px rgba(37, 99, 235, 0.3)',
                                    opacity: isLoading ? 0.7 : 1,
                                    transform: isLoading ? 'scale(0.98)' : 'scale(1)'
                                }}
                                onMouseOver={(e) => !isLoading && (e.currentTarget.style.transform = 'translateY(-2px)')}
                                onMouseOut={(e) => !isLoading && (e.currentTarget.style.transform = 'translateY(0)')}
                            >
                                {isLoading ? <i className="fa fa-spinner fa-spin"></i> : 'Create My Account'}
                            </button>
                            
                            <div style={{ textAlign: 'center', fontSize: '0.9rem', color: '#64748b', marginTop: '0.5rem' }}>
                                Already have an account? <Link to="/login" style={{ color: '#2563eb', fontWeight: 600, textDecoration: 'none' }}>Log In</Link>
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

export default Signup;
