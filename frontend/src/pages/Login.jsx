import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { API_URL } from '../data/constants';
import '../index.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [loginType, setLoginType] = useState('email'); // email or mobile
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        
        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('userId', data.user.id);
                localStorage.setItem('userName', data.user.name);
                localStorage.setItem('userEmail', data.user.email);
                localStorage.setItem('isLoggedIn', 'true');
                navigate('/');
            } else {
                setError(data.error || 'Login failed');
                setIsLoading(false);
            }
        } catch (error) {
            setError('Server connection failed. Please ensure the backend is running.');
            setIsLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setIsLoading(true);
        setError('');
        
        try {
            // Simulate network/popup delay
            await new Promise(resolve => setTimeout(resolve, 1200));
            
            const response = await fetch(`${API_URL}/auth/google-demo`, {
                method: 'POST'
            });
            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('userId', data.user.id);
                localStorage.setItem('userName', data.user.name);
                localStorage.setItem('userEmail', data.user.email);
                localStorage.setItem('isLoggedIn', 'true');
                navigate('/');
            } else {
                setError(data.error || 'Google Login failed');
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
                            Welcome <br/>
                            <span style={{ 
                                background: 'linear-gradient(to right, #2563eb, #9333ea)', 
                                WebkitBackgroundClip: 'text', 
                                color: 'transparent' 
                            }}>Back!</span>
                        </h2>
                        <p style={{ color: '#475569', fontSize: '1.15rem', maxWidth: '420px', margin: '0 auto', lineHeight: 1.6 }}>
                            Log in to your account to discover the latest career opportunities and continue your journey.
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
                            alt="Welcome back" 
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
                            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>Log In</h1>
                            <p style={{ color: '#64748b', fontSize: '1rem' }}>Enter your credentials to access your account.</p>
                        </div>

                        {/* Toggle Email/Mobile - Segmented Control */}
                        <div style={{ display: 'flex', background: '#f1f5f9', borderRadius: '12px', padding: '0.4rem', marginBottom: '2rem' }}>
                            <button 
                                type="button"
                                onClick={() => setLoginType('email')}
                                style={{ flex: 1, padding: '0.7rem', borderRadius: '10px', border: 'none', background: loginType === 'email' ? 'white' : 'transparent', color: loginType === 'email' ? '#0f172a' : '#64748b', fontWeight: 600, fontSize: '0.95rem', cursor: 'pointer', boxShadow: loginType === 'email' ? '0 2px 10px rgba(0,0,0,0.05)' : 'none', transition: 'all 0.3s ease' }}
                            >
                                Email Id
                            </button>
                            <button 
                                type="button"
                                onClick={() => setLoginType('mobile')}
                                style={{ flex: 1, padding: '0.7rem', borderRadius: '10px', border: 'none', background: loginType === 'mobile' ? 'white' : 'transparent', color: loginType === 'mobile' ? '#0f172a' : '#64748b', fontWeight: 600, fontSize: '0.95rem', cursor: 'pointer', boxShadow: loginType === 'mobile' ? '0 2px 10px rgba(0,0,0,0.05)' : 'none', transition: 'all 0.3s ease' }}
                            >
                                Mobile
                            </button>
                        </div>

                        {error && (
                            <div style={{ padding: '1rem', background: '#fef2f2', color: '#ef4444', borderRadius: '12px', fontSize: '0.95rem', marginBottom: '1.5rem', border: '1px solid #fee2e2', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <i className="fas fa-exclamation-circle"></i> {error}
                            </div>
                        )}

                        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: '#334155', marginBottom: '0.5rem' }}>
                                    {loginType === 'email' ? 'Email Address' : 'Mobile Number'}
                                </label>
                                <input 
                                    type={loginType === 'email' ? 'email' : 'tel'}
                                    required 
                                    placeholder={loginType === 'email' ? 'jane@example.com' : '+1 (555) 000-0000'}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    style={inputStyle}
                                    onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                    onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: '#334155', marginBottom: '0.5rem' }}>Password</label>
                                <div style={{ position: 'relative' }}>
                                    <input 
                                        type={showPassword ? 'text' : 'password'}
                                        required 
                                        placeholder="••••••••••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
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

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.2rem' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: '#475569', cursor: 'pointer' }}>
                                    <input type="checkbox" style={{ accentColor: '#2563eb', width: '18px', height: '18px', cursor: 'pointer' }} /> 
                                    Remember Me
                                </label>
                                <Link to="/forgot-password" style={{ color: '#2563eb', fontSize: '0.9rem', textDecoration: 'none', fontWeight: 600 }}>Forgot Password?</Link>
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
                                {isLoading ? <i className="fa fa-spinner fa-spin"></i> : 'Log In'}
                            </button>

                            <div style={{ position: 'relative', textAlign: 'center', margin: '1.5rem 0' }}>
                                <span style={{ background: 'rgba(255, 255, 255, 0.85)', padding: '0 15px', color: '#94a3b8', fontSize: '0.9rem', fontWeight: 500, position: 'relative', zIndex: 1 }}>OR</span>
                                <div style={{ position: 'absolute', top: '50%', left: '0', right: '0', height: '1px', background: '#e2e8f0', zIndex: 0 }}></div>
                            </div>
                            
                            <button 
                                type="button" 
                                onClick={handleGoogleLogin}
                                disabled={isLoading}
                                style={{ 
                                    width: '100%', 
                                    padding: '0.9rem', 
                                    borderRadius: '12px', 
                                    background: 'white', 
                                    color: '#334155', 
                                    border: '1px solid #e2e8f0', 
                                    fontSize: '1rem', 
                                    fontWeight: 600, 
                                    cursor: isLoading ? 'not-allowed' : 'pointer', 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    justifyContent: 'center', 
                                    gap: '0.8rem', 
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                                    transition: 'all 0.2s ease',
                                    opacity: isLoading ? 0.7 : 1
                                }}
                                onMouseOver={(e) => !isLoading && (e.currentTarget.style.background = '#f8fafc')}
                                onMouseOut={(e) => !isLoading && (e.currentTarget.style.background = 'white')}
                            >
                                <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" style={{ width: '20px', height: '20px' }} />
                                Continue with Google
                            </button>

                            <div style={{ textAlign: 'center', fontSize: '0.95rem', color: '#64748b', marginTop: '1.5rem' }}>
                                Don't have an account? <Link to="/signup" style={{ color: '#2563eb', fontWeight: 700, textDecoration: 'none' }}>Register for free</Link>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
            
            {/* Floating WhatsApp Button */}
            <a href="https://wa.me/" target="_blank" rel="noreferrer" style={{ position: 'fixed', bottom: '2rem', right: '2rem', width: '60px', height: '60px', borderRadius: '50%', background: '#25D366', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', boxShadow: '0 4px 15px rgba(37, 211, 102, 0.4)', zIndex: 100, textDecoration: 'none', transition: 'transform 0.3s' }} onMouseOver={(e) => e.currentTarget.style.transform='scale(1.1)'} onMouseOut={(e) => e.currentTarget.style.transform='scale(1)'}>
                <i className="fab fa-whatsapp"></i>
            </a>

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

export default Login;
