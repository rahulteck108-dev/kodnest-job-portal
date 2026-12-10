import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../index.css';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light'); // Default light for Jobcliff look
    const [activeJobTab, setActiveJobTab] = useState('locations');
    const [isJobMenuOpen, setIsJobMenuOpen] = useState(false);
    const [isPracticeMenuOpen, setIsPracticeMenuOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark');
    };

    const handleLogout = () => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userId');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        navigate('/');
    };

    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    return (
        <>
        <nav style={{ background: 'var(--card-bg)', borderBottom: '1px solid var(--glass-border)', padding: '0.5rem 5%', position: 'sticky', top: 0, zIndex: 50, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="nav-brand" onClick={() => navigate('/')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <i className="fa fa-globe" style={{color: '#4caf50', fontSize: '2rem'}}></i>
                <div style={{display: 'flex', flexDirection: 'column', lineHeight: '1'}}>
                    <span style={{fontSize: '1.8rem', fontWeight: '900', color: '#026bd6', letterSpacing: '-1px'}}>Kodnest Job Portal</span>
                </div>
            </div>
            
            <button
                type="button"
                className={`nav-toggle ${isMobileMenuOpen ? 'open' : ''}`}
                aria-label="Toggle navigation"
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(prev => !prev)}
            >
                <i className={`fa ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>

            <div className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`} style={{ display: 'flex', gap: '1.2rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <Link to="/" onClick={closeMobileMenu} style={{ color: location.pathname === '/' ? '#026bd6' : 'var(--text-main)', fontWeight: 500, textDecoration: 'none', fontSize: '0.9rem' }}>Home</Link>
                
                {/* Dropdown for Jobs */}
                <div className="nav-dropdown mega-dropdown" style={{ position: 'relative', cursor: 'pointer' }} onMouseEnter={() => { setIsJobMenuOpen(true); setActiveJobTab('locations'); }} onMouseLeave={() => setIsJobMenuOpen(false)}>
                    <div onClick={() => { setIsJobMenuOpen(false); closeMobileMenu(); navigate('/jobs'); }} style={{ color: location.pathname === '/jobs' ? '#026bd6' : 'var(--text-main)', fontWeight: 500, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.3rem', textDecoration: 'none', padding: '0.5rem 0' }}>
                        Jobs <i className="fa fa-chevron-down" style={{ fontSize: '0.7rem' }}></i>
                    </div>
                    
                    <div className="mega-menu" onClick={() => setIsJobMenuOpen(false)} style={{ display: isJobMenuOpen ? 'flex' : 'none', position: 'absolute', top: '100%', left: '-50px', background: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', minWidth: '450px', minHeight: '300px', zIndex: 100, overflow: 'hidden' }}>
                        {/* Left Sidebar */}
                        <div style={{ width: '40%', background: '#eff6ff', padding: '1rem 0', borderRight: '1px solid #e2e8f0' }}>
                            {[
                                { id: 'locations', label: 'Job Locations' },
                                { id: 'categories', label: 'Job Categories' },
                                { id: 'workMode', label: 'Work Mode' },
                                { id: 'experience', label: 'Experience Level' }
                            ].map(tab => (
                                <div 
                                    key={tab.id}
                                    onMouseEnter={() => setActiveJobTab(tab.id)}
                                    style={{ 
                                        padding: '0.8rem 1.5rem', 
                                        fontSize: '0.9rem', 
                                        color: activeJobTab === tab.id ? '#026bd6' : '#475569', 
                                        background: activeJobTab === tab.id ? 'white' : 'transparent', 
                                        borderLeft: activeJobTab === tab.id ? '3px solid #026bd6' : '3px solid transparent', 
                                        fontWeight: activeJobTab === tab.id ? 600 : 400 
                                    }}
                                >
                                    {tab.label}
                                </div>
                            ))}
                        </div>
                        
                        {/* Right Content */}
                        <div style={{ width: '60%', padding: '1.5rem', background: 'white' }}>
                            {activeJobTab === 'locations' && (
                                <div>
                                    <h4 style={{ margin: '0 0 1rem 0', color: '#0f172a', fontSize: '1rem', fontWeight: 600 }}>Jobs by Location</h4>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.8rem' }}>
                                        {['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Pune', 'Chennai', 'Kolkata', 'Ahmedabad'].map(city => (
                                            <Link key={city} to={`/jobs?city=${city}`} style={{ color: '#475569', textDecoration: 'none', fontSize: '0.85rem' }} onMouseEnter={e=>e.target.style.color='#026bd6'} onMouseLeave={e=>e.target.style.color='#475569'}>Jobs in {city}</Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                            
                            {activeJobTab === 'categories' && (
                                <div>
                                    <h4 style={{ margin: '0 0 1rem 0', color: '#0f172a', fontSize: '1rem', fontWeight: 600 }}>Jobs by Category</h4>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.8rem' }}>
                                        {['IT', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Design'].map(cat => (
                                            <Link key={cat} to={`/jobs?category=${cat}`} style={{ color: '#475569', textDecoration: 'none', fontSize: '0.85rem' }} onMouseEnter={e=>e.target.style.color='#026bd6'} onMouseLeave={e=>e.target.style.color='#475569'}>{cat} Jobs</Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                            
                            {activeJobTab === 'workMode' && (
                                <div>
                                    <h4 style={{ margin: '0 0 1rem 0', color: '#0f172a', fontSize: '1rem', fontWeight: 600 }}>Jobs by Work Mode</h4>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.8rem' }}>
                                        {['Remote', 'Hybrid', 'Onsite', 'Part-Time', 'Freelance'].map(mode => (
                                            <Link key={mode} to={`/jobs?type=${mode}`} style={{ color: '#475569', textDecoration: 'none', fontSize: '0.85rem' }} onMouseEnter={e=>e.target.style.color='#026bd6'} onMouseLeave={e=>e.target.style.color='#475569'}>{mode} Jobs</Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                            
                            {activeJobTab === 'experience' && (
                                <div>
                                    <h4 style={{ margin: '0 0 1rem 0', color: '#0f172a', fontSize: '1rem', fontWeight: 600 }}>Jobs by Experience</h4>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.8rem' }}>
                                        {['Fresher', '1-3 Years', '3-5 Years', '5+ Years'].map(exp => (
                                            <Link key={exp} to={`/jobs?experience=${exp}`} style={{ color: '#475569', textDecoration: 'none', fontSize: '0.85rem' }} onMouseEnter={e=>e.target.style.color='#026bd6'} onMouseLeave={e=>e.target.style.color='#475569'}>{exp} Experience</Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <Link to="/companies" onClick={closeMobileMenu} style={{ color: location.pathname === '/companies' ? '#026bd6' : 'var(--text-main)', fontWeight: 500, textDecoration: 'none', fontSize: '0.9rem' }}>Companies</Link>
                
                {/* Dropdown for Learn / Practice */}
                <div className="nav-dropdown" style={{ position: 'relative', cursor: 'pointer' }} onMouseEnter={() => setIsPracticeMenuOpen(true)} onMouseLeave={() => setIsPracticeMenuOpen(false)}>
                    <span style={{ color: 'var(--text-main)', fontWeight: 500, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        Practice <i className="fa fa-chevron-down" style={{ fontSize: '0.7rem' }}></i>
                    </span>
                    <div className="dropdown-menu" onClick={() => setIsPracticeMenuOpen(false)} style={{ display: isPracticeMenuOpen ? 'block' : 'none', position: 'absolute', top: '100%', left: 0, background: 'var(--card-bg)', border: '1px solid var(--glass-border)', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', padding: '0.5rem 0', minWidth: '150px', zIndex: 100 }}>
                        <Link to="/compiler" onClick={closeMobileMenu} style={{ display: 'block', padding: '0.5rem 1rem', color: 'var(--text-main)', textDecoration: 'none', fontSize: '0.9rem' }}>Compiler</Link>
                        <Link to="/aptitude" onClick={closeMobileMenu} style={{ display: 'block', padding: '0.5rem 1rem', color: 'var(--text-main)', textDecoration: 'none', fontSize: '0.9rem' }}>Aptitude</Link>
                        <Link to="/dsa" onClick={closeMobileMenu} style={{ display: 'block', padding: '0.5rem 1rem', color: 'var(--text-main)', textDecoration: 'none', fontSize: '0.9rem' }}>DSA</Link>
                        <Link to="/technical" onClick={closeMobileMenu} style={{ display: 'block', padding: '0.5rem 1rem', color: 'var(--text-main)', textDecoration: 'none', fontSize: '0.9rem' }}>Technical</Link>
                        <Link to="/hr" onClick={closeMobileMenu} style={{ display: 'block', padding: '0.5rem 1rem', color: 'var(--text-main)', textDecoration: 'none', fontSize: '0.9rem' }}>HR Prep</Link>
                    </div>
                </div>

                <Link to="/" onClick={closeMobileMenu} style={{ color: 'var(--text-main)', fontWeight: 500, textDecoration: 'none', fontSize: '0.9rem' }}>Courses</Link>
                <Link to="/blogs" onClick={closeMobileMenu} style={{ color: location.pathname === '/blogs' ? '#026bd6' : 'var(--text-main)', fontWeight: 500, textDecoration: 'none', fontSize: '0.9rem' }}>Blogs</Link>
                <Link to="/faqs" onClick={closeMobileMenu} style={{ color: location.pathname === '/faqs' ? '#026bd6' : 'var(--text-main)', fontWeight: 500, textDecoration: 'none', fontSize: '0.9rem' }}>FAQs</Link>
                <div className="mobile-auth-links">
                    {!isLoggedIn ? (
                        <>
                            <Link to="/login" onClick={closeMobileMenu}>Log in</Link>
                            <Link to="/signup" onClick={closeMobileMenu}>Sign Up</Link>
                        </>
                    ) : (
                        <button type="button" onClick={() => { closeMobileMenu(); handleLogout(); }}>Logout</button>
                    )}
                </div>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <button id="theme-toggle" className="theme-btn" aria-label="Toggle Theme" onClick={toggleTheme} style={{ background: 'transparent', border: 'none', color: 'var(--text-dim)', fontSize: '1.2rem', cursor: 'pointer' }}>
                    <i className={`fa ${theme === 'dark' ? 'fa-moon' : 'fa-sun'}`}></i>
                </button>
                
                {!isLoggedIn ? (
                    <div id="auth-buttons" style={{ display: 'flex', gap: '1rem' }}>
                        <button 
                            onClick={() => navigate('/login')}
                            style={{ padding: '0.5rem 1.5rem', borderRadius: '50px', border: '1px solid #026bd6', color: '#026bd6', background: 'transparent', fontWeight: 500, cursor: 'pointer', transition: 'all 0.3s' }}
                            onMouseOver={(e) => { e.target.style.background = '#026bd6'; e.target.style.color = 'white'; }}
                            onMouseOut={(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#026bd6'; }}
                        >
                            Log in
                        </button>
                        <button 
                            onClick={() => navigate('/signup')}
                            style={{ padding: '0.5rem 1.5rem', borderRadius: '50px', border: '1px solid #026bd6', color: '#026bd6', background: 'transparent', fontWeight: 500, cursor: 'pointer', transition: 'all 0.3s' }}
                            onMouseOver={(e) => { e.target.style.background = '#026bd6'; e.target.style.color = 'white'; }}
                            onMouseOut={(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#026bd6'; }}
                        >
                            Sign Up
                        </button>
                    </div>
                ) : (
                    <div id="user-profile" onClick={handleLogout}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer', padding: '0.4rem', borderRadius: '50px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', paddingRight: '1rem' }}>
                        <div style={{ width: '35px', height: '35px', borderRadius: '50%', background: 'linear-gradient(135deg, #026bd6, #10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '1.1rem' }}>
                            U
                        </div>
                        <span style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--text-main)' }}>Logout</span>
                    </div>
                )}
            </div>
        </nav>
        </>
    );
};

export default Navbar;
