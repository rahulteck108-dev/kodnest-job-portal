import React, { useState, useEffect } from 'react';
import '../index.css';

const slides = [
    {
        id: 1,
        bgClass: 'pm-banner',
        contentStyle: {},
        topBadge: (
            <div className="pm-logo-area">
                <div className="pm-icon-wrapper">
                    <i className="fa fa-user-tie" style={{ color: '#ff9800', fontSize: '2.5rem' }}></i>
                </div>
                <div className="pm-logo-text">
                    <h3><span style={{color: '#ff9800', fontSize: '1.2rem', verticalAlign: 'top', marginRight: '2px'}}>PM</span>Internship</h3>
                    <p>LEARN FROM THE BEST</p>
                </div>
            </div>
        ),
        headline: (
            <>START YOUR CAREER WITH THE<br/><span className="highlight-box">PRIME MINISTER'S INTERNSHIP SCHEME</span></>
        ),
        subheadline: "Gain experience. Build skills. Get ahead.",
        buttons: (
            <>
                <button className="btn-register">Register Now</button>
                <button className="btn-explore">Explore Jobs</button>
            </>
        ),
        extraContent: null,
        imageSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 2,
        bgClass: 'banner-white-blue',
        contentStyle: { color: '#0f172a' },
        topBadge: null,
        headline: (
            <span style={{ color: '#0f172a', fontWeight: 900 }}>ONE REGISTRATION<br/>UNLIMITED JOBS</span>
        ),
        subheadline: (
            <span style={{ color: '#0f172a', fontWeight: 600 }}>Post unlimited job openings and<br/>connect with the right talent, <span style={{color: '#22c55e'}}>faster</span></span>
        ),
        buttons: (
            <button className="btn-register" style={{ background: '#026bd6', color: 'white' }}>Register Now</button>
        ),
        extraContent: (
            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '2rem', flexWrap: 'wrap', background: '#0f172a', padding: '1rem', borderRadius: '12px', color: 'white' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <div style={{ background: 'white', color: '#0f172a', padding: '0.5rem', borderRadius: '50%' }}><i className="fa fa-briefcase"></i></div>
                    <div style={{ fontSize: '0.85rem' }}><strong>Unlimited</strong><br/>Job Postings</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <div style={{ background: 'white', color: '#0f172a', padding: '0.5rem', borderRadius: '50%' }}><i className="fa fa-bolt"></i></div>
                    <div style={{ fontSize: '0.85rem' }}><strong>Faster</strong><br/>Hiring</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <div style={{ background: 'white', color: '#0f172a', padding: '0.5rem', borderRadius: '50%' }}><i className="fa fa-rupee-sign"></i></div>
                    <div style={{ fontSize: '0.85rem' }}><strong>One-time</strong><br/>Registration</div>
                </div>
            </div>
        ),
        imageSrc: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 3,
        bgClass: 'banner-light',
        contentStyle: { color: '#0f172a' },
        topBadge: null,
        headline: (
            <span style={{ color: '#026bd6', fontWeight: 900 }}>INDIA'S #1 PLATFORM FOR<br/>FRESHERS JOBS <span style={{color: '#22c55e'}}>+ SKILL TRAINING</span></span>
        ),
        subheadline: (
            <span style={{ color: '#475569', fontWeight: 500, lineHeight: 1.5 }}>Browse job vacancies from top companies hiring freshers and graduates across India right now. Explore opportunities and apply easily today.</span>
        ),
        buttons: (
            <>
                <button className="btn-register" style={{ background: '#026bd6', color: 'white' }}>Register Now</button>
                <button className="btn-explore" style={{ border: '2px solid #026bd6', color: '#026bd6' }}>Explore Jobs</button>
            </>
        ),
        extraContent: (
            <div style={{ background: '#22c55e', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', display: 'inline-block', fontWeight: 600, marginTop: '1.5rem', fontSize: '0.9rem' }}>
                Connect with companies offering freshers jobs across India.
            </div>
        ),
        imageSrc: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 4,
        bgClass: 'pm-banner', // Reusing green/blue theme for now
        contentStyle: {},
        topBadge: (
            <div style={{ color: '#ff9800', fontWeight: 800, fontSize: '1.2rem', marginBottom: '1rem' }}>
                <i className="fa fa-laptop-house"></i> REMOTE WORK REVOLUTION
            </div>
        ),
        headline: (
            <>WORK FROM ANYWHERE<br/><span className="highlight-box">FIND TOP REMOTE JOBS</span></>
        ),
        subheadline: "Embrace flexibility. Work for global companies from your home.",
        buttons: (
            <>
                <button className="btn-register">Find Remote Jobs</button>
            </>
        ),
        extraContent: null,
        imageSrc: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 5,
        bgClass: 'banner-white-blue',
        contentStyle: { color: '#0f172a' },
        topBadge: null,
        headline: (
            <span style={{ color: '#0f172a', fontWeight: 900 }}>UPSKILL AND ADVANCE<br/>YOUR IT CAREER</span>
        ),
        subheadline: (
            <span style={{ color: '#475569', fontWeight: 500, lineHeight: 1.5 }}>Access premium technical courses, DSA problem sheets, and Aptitude tests to crack your next big interview.</span>
        ),
        buttons: (
            <>
                <button className="btn-register" style={{ background: '#026bd6', color: 'white' }}>Start Learning</button>
                <button className="btn-explore" style={{ border: '2px solid #026bd6', color: '#026bd6' }}>Practice DSA</button>
            </>
        ),
        extraContent: null,
        imageSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 6,
        bgClass: 'banner-light',
        contentStyle: { color: '#0f172a' },
        topBadge: (
            <div style={{ color: '#22c55e', fontWeight: 800, fontSize: '1.2rem', marginBottom: '1rem' }}>
                <i className="fa fa-handshake"></i> YOUR JOURNEY STARTS HERE
            </div>
        ),
        headline: (
            <span style={{ color: '#026bd6', fontWeight: 900 }}>WELCOME TO <br/>KODNEST JOB PORTAL</span>
        ),
        subheadline: (
            <span style={{ color: '#475569', fontWeight: 500, lineHeight: 1.5 }}>Discover top opportunities, connect with industry leaders, and take the next big step in your career.</span>
        ),
        buttons: (
            <>
                <button className="btn-register" style={{ background: '#026bd6', color: 'white' }}>Get Started</button>
            </>
        ),
        extraContent: null,
        imageSrc: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80"
    }
];

const Banner = () => {
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(interval);
    }, []);

    const slide = slides[currentSlideIndex];

    return (
        <section className={`banner-wrapper ${slide.bgClass}`} style={{ position: 'relative', transition: 'background-color 0.5s ease' }}>
            <div className="pm-banner-content" style={{ ...slide.contentStyle, zIndex: 10, opacity: 1, animation: 'fadeIn 0.5s ease' }} key={`content-${slide.id}`}>
                {slide.topBadge}
                
                <h1 className="pm-headline" style={slide.bgClass.includes('white') ? { color: '#0f172a' } : {}}>
                    {slide.headline}
                </h1>
                
                <p className="pm-subheadline" style={slide.bgClass.includes('white') ? { color: '#475569' } : {}}>
                    {slide.subheadline}
                </p>

                {slide.extraContent}
                
                <div className="pm-actions" style={{ marginTop: slide.extraContent ? '1rem' : '2rem' }}>
                    {slide.buttons}
                </div>
            </div>
            
            <div className="pm-banner-image" style={{ position: 'relative', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {slide.bgClass === 'pm-banner' && (
                    <div className="curved-arrow" style={{ zIndex: 10 }}>
                        <svg viewBox="0 0 100 50" width="150" height="75">
                            <path d="M 10 40 Q 50 -10 90 40" fill="none" stroke="white" strokeWidth="2" strokeDasharray="5,5" />
                            <polygon points="5,45 15,40 10,30" fill="white" />
                        </svg>
                    </div>
                )}
                
                {slides.map((s, index) => (
                    <img 
                        key={s.id}
                        src={s.imageSrc} 
                        alt="Hero Graphic" 
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            maxWidth: 'none',
                            maxHeight: 'none',
                            bottom: 'auto',
                            right: 'auto',
                            objectFit: 'cover',
                            opacity: currentSlideIndex === index ? 1 : 0,
                            transition: 'opacity 1s ease-in-out',
                            zIndex: currentSlideIndex === index ? 5 : 0,
                            borderRadius: '16px',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                        }}
                    />
                ))}
            </div>

            {/* Pagination Dots */}
            <div style={{ position: 'absolute', bottom: '1rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '0.5rem', zIndex: 20 }}>
                {slides.map((_, index) => (
                    <button 
                        key={index} 
                        onClick={() => setCurrentSlideIndex(index)}
                        style={{ 
                            width: '10px', 
                            height: '10px', 
                            borderRadius: '50%', 
                            border: 'none',
                            background: currentSlideIndex === index ? '#026bd6' : 'rgba(0,0,0,0.2)',
                            cursor: 'pointer',
                            padding: 0,
                            transition: 'background 0.3s'
                        }}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
};

export default Banner;
