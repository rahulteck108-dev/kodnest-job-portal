import React, { useState, useRef } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import '../index.css';

const ApplyJob = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const jobData = location.state || {};
    const fileInputRef = useRef(null);
    
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        experience: '',
        resume: null
    });

    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFormData({ ...formData, resume: e.target.files[0] });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            alert(`Application successfully submitted for ${jobData.jobTitle || 'the role'} at ${jobData.company || 'the company'}!`);
            setIsLoading(false);
            navigate('/'); 
        }, 1500);
    };

    const inputStyle = { 
        width: '100%', 
        padding: '0.8rem 1rem', 
        borderRadius: '8px', 
        border: '1px solid #e2e8f0', 
        background: '#ffffff',
        outline: 'none', 
        fontSize: '0.95rem', 
        color: '#0f172a',
        transition: 'all 0.2s',
        boxSizing: 'border-box'
    };

    const labelStyle = { 
        display: 'block', 
        fontSize: '0.85rem', 
        fontWeight: 600, 
        color: '#0f172a', 
        marginBottom: '0.4rem' 
    };

    return (
        <div style={{ 
            background: '#f4f7fb',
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
                gap: '2rem', 
                flexWrap: 'wrap',
                maxWidth: '1200px',
                margin: '0 auto'
            }}>
                {/* Left Side: Job Details Summary */}
                <div style={{ 
                    flex: '1 1 450px', 
                    display: 'flex', 
                    flexDirection: 'column',
                    justifyContent: 'center', 
                    padding: '2rem 1rem'
                }}>
                    <div style={{ 
                        background: 'linear-gradient(135deg, #1e293b, #0f172a)', 
                        borderRadius: '24px', 
                        padding: '3rem', 
                        color: 'white',
                        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        {/* Decorative circle */}
                        <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.2)', filter: 'blur(30px)' }}></div>
                        <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(147, 51, 234, 0.2)', filter: 'blur(40px)' }}></div>
                        
                        <div style={{ position: 'relative', zIndex: 10 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                                <div style={{ width: '60px', height: '60px', borderRadius: '12px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <i className="fa fa-building" style={{ fontSize: '1.8rem', color: '#3b82f6' }}></i>
                                </div>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#94a3b8', fontWeight: 500 }}>{jobData.company || 'Tech Company'}</h3>
                                    <h2 style={{ margin: '0.2rem 0 0 0', fontSize: '2rem', fontWeight: 800 }}>{jobData.jobTitle || 'Software Engineer'}</h2>
                                </div>
                            </div>
                            
                            <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                                You are about to apply for a fantastic opportunity. Please ensure your details and resume are up-to-date before submitting your application.
                            </p>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px' }}>
                                    <i className="fa fa-map-marker-alt" style={{ color: '#3b82f6', fontSize: '1.2rem', width: '20px', textAlign: 'center' }}></i>
                                    <span style={{ fontSize: '0.95rem' }}>{jobData.location || 'Remote / Office'}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px' }}>
                                    <i className="fa fa-briefcase" style={{ color: '#10b981', fontSize: '1.2rem', width: '20px', textAlign: 'center' }}></i>
                                    <span style={{ fontSize: '0.95rem' }}>{jobData.type || 'Full Time'}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px' }}>
                                    <i className="fa fa-rupee-sign" style={{ color: '#f59e0b', fontSize: '1.2rem', width: '20px', textAlign: 'center' }}></i>
                                    <span style={{ fontSize: '0.95rem' }}>{jobData.salary || 'Competitive Salary'}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Form Card matching the screenshot */}
                <div style={{ 
                    flex: '1 1 500px', 
                    display: 'flex', 
                    justifyContent: 'center', 
                    flexDirection: 'column', 
                    maxWidth: '550px'
                }}>
                    <div>
                        <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>
                            Submit Application
                        </h1>
                        <p style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '2rem' }}>
                            Submit your valid details to apply for <strong>{jobData.jobTitle || 'the role'}</strong> at <strong>{jobData.company || 'the company'}</strong>.
                        </p>
                    </div>

                    <div style={{ 
                        background: '#ffffff', 
                        borderRadius: '16px', 
                        padding: '2.5rem', 
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)', 
                        border: '1px solid #f1f5f9' 
                    }}>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ flex: 1 }}>
                                    <label style={labelStyle}>Full Name</label>
                                    <input 
                                        type="text" name="fullName" required placeholder="John Doe" 
                                        value={formData.fullName} onChange={handleChange}
                                        style={inputStyle}
                                        onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                        onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                    />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label style={labelStyle}>Email Id</label>
                                    <input 
                                        type="email" name="email" required placeholder="johndoe@gmail.com" 
                                        value={formData.email} onChange={handleChange}
                                        style={inputStyle}
                                        onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                        onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ flex: 1 }}>
                                    <label style={labelStyle}>Phone Number</label>
                                    <input 
                                        type="tel" name="phone" required placeholder="98765 43210" 
                                        value={formData.phone} onChange={handleChange}
                                        style={inputStyle}
                                        onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                        onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                    />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label style={labelStyle}>Experience</label>
                                    <select 
                                        name="experience" required
                                        value={formData.experience} onChange={handleChange}
                                        style={{...inputStyle, appearance: 'none', background: '#ffffff url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%2394a3b8%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E") no-repeat right 1rem top 50%', backgroundSize: '0.65rem auto'}}
                                        onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                        onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                    >
                                        <option value="" disabled>Fresher</option>
                                        <option value="Fresher">Fresher (0 years)</option>
                                        <option value="1-3 years">1-3 years</option>
                                        <option value="3-5 years">3-5 years</option>
                                        <option value="5+ years">5+ years</option>
                                    </select>
                                </div>
                            </div>

                            <div style={{ marginTop: '0.5rem' }}>
                                <label style={labelStyle}>Upload Resume</label>
                                <div 
                                    style={{ 
                                        border: '1px dashed #cbd5e1', 
                                        borderRadius: '8px', 
                                        padding: '2rem 1rem', 
                                        display: 'flex', 
                                        flexDirection: 'column', 
                                        alignItems: 'center', 
                                        justifyContent: 'center', 
                                        background: '#f8fafc',
                                        transition: 'all 0.3s ease',
                                        cursor: 'pointer'
                                    }}
                                    onClick={() => fileInputRef.current.click()}
                                    onMouseOver={(e) => e.currentTarget.style.borderColor = '#3b82f6'}
                                    onMouseOut={(e) => e.currentTarget.style.borderColor = '#cbd5e1'}
                                >
                                    <div style={{ color: '#0284c7', marginBottom: '0.5rem' }}>
                                        <i className="fa fa-upload" style={{ fontSize: '1.5rem' }}></i>
                                    </div>
                                    <div style={{ color: '#475569', fontSize: '0.85rem', marginBottom: '0.2rem' }}>
                                        {formData.resume ? formData.resume.name : 'Upload your Resume'}
                                    </div>
                                    <div style={{ color: '#94a3b8', fontSize: '0.75rem', marginBottom: '1rem' }}>OR</div>
                                    <div style={{ border: '1px solid #0284c7', color: '#0284c7', padding: '0.4rem 1.2rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>
                                        Browse Files
                                    </div>
                                    <div style={{ color: '#ef4444', fontSize: '0.7rem', marginTop: '0.5rem' }}>Maximum file size: 2 MB</div>
                                    
                                    <input 
                                        type="file" 
                                        ref={fileInputRef} 
                                        onChange={handleFileChange}
                                        style={{ display: 'none' }} 
                                        accept=".pdf,.doc,.docx"
                                        required
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                                <input type="checkbox" id="whatsappAlerts" style={{ accentColor: '#3b82f6', width: '16px', height: '16px', cursor: 'pointer' }} />
                                <label htmlFor="whatsappAlerts" style={{ fontSize: '0.85rem', color: '#334155', cursor: 'pointer' }}>Receive Job Alerts on WhatsApp</label>
                            </div>

                            <button 
                                type="submit" 
                                disabled={isLoading}
                                style={{ 
                                    width: '100%', 
                                    padding: '0.9rem', 
                                    borderRadius: '8px', 
                                    background: '#60a5fa', 
                                    color: 'white', 
                                    border: 'none', 
                                    fontSize: '1rem', 
                                    fontWeight: 600, 
                                    cursor: 'pointer', 
                                    marginTop: '0.5rem', 
                                    transition: 'all 0.3s ease',
                                    opacity: isLoading ? 0.7 : 1
                                }}
                                onMouseOver={(e) => !isLoading && (e.currentTarget.style.background = '#3b82f6')}
                                onMouseOut={(e) => !isLoading && (e.currentTarget.style.background = '#60a5fa')}
                            >
                                {isLoading ? <i className="fa fa-spinner fa-spin"></i> : 'Apply Now'}
                            </button>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ApplyJob;
