import React, { useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../index.css';

const JobDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    
    // Fallback if accessed directly without state
    const job = location.state?.job || {
        title: 'Job Opening',
        company: 'Company Name',
        location: 'Location not specified',
        type: 'Full Time',
        salary: 'Not specified',
        posted: 'Recently',
        description: 'Details for this job are not available.',
        logo: 'fa-briefcase',
        color: '#026bd6',
        experience: 'Not specified'
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    const similarJobs = [
        {
            title: 'we are hiring digital marketing executive in salem',
            company: 'Company',
            type: 'Work From Office',
            time: 'Full Time',
            salary: '15k - 25k',
            posted: 'Posted today',
            description: 'We are looking for a creative, data-driven, and results-oriented Digital Marketing Executive to plan, execute, and optimize digital marketing campaigns that increase brand awareness, generate leads, and drive business growth.',
        },
        {
            title: 'we are hiring graphic designer in salem',
            company: 'Company',
            type: 'Work From Office',
            time: 'Full Time',
            salary: '15k - 25k',
            posted: 'Posted today',
            description: 'We are seeking a creative and detail-oriented Graphic Designer to create visually appealing designs for digital and print media. The ideal candidate should have strong design skills, creativity, and proficiency in industry-standard design software...',
        },
        {
            title: 'we are hiring typist in salem',
            company: 'Company',
            type: 'Work From Office',
            time: 'Full Time',
            salary: '15k - 25k',
            posted: 'Posted today',
            description: 'We are seeking a fast and accurate Typist to prepare, format, and maintain documents while ensuring high levels of accuracy and confidentiality. The ideal candidate should possess excellent typing speed, attention to detail...',
        }
    ];

    return (
        <div className="job-details-page" style={{ background: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <TopBar />
            <Navbar />

            <main style={{ flex: 1, padding: '2rem 5%', display: 'flex', justifyContent: 'center' }}>
                <div style={{ maxWidth: '1000px', width: '100%', background: 'white', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', padding: '2.5rem', border: '1px solid #f1f5f9' }}>
                    
                    {/* Header Section */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #f1f5f9', paddingBottom: '1.5rem', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                        <div>
                            <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>{job.title}</h1>
                            <p style={{ fontSize: '1rem', color: '#64748b', fontWeight: 500, marginBottom: '0.8rem' }}>{job.company}</p>
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: '#64748b', fontSize: '0.9rem', maxWidth: '700px', lineHeight: 1.5 }}>
                                <i className="fa fa-map-marker-alt" style={{ marginTop: '0.2rem', color: '#94a3b8' }}></i>
                                <span>{job.location}</span>
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '80px', height: '80px', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.5rem' }}>
                            <div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg, ${job.color}ee, ${job.color})`, borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 900 }}>
                                <i className={`fa ${job.logo}`}></i>
                            </div>
                        </div>
                    </div>

                    {/* Key Info Row */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                                <i className="far fa-clock"></i> Start Date
                            </div>
                            <div style={{ fontWeight: 600, color: '#0f172a', fontSize: '0.95rem' }}>Immediately</div>
                        </div>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                                <i className="fa fa-rupee-sign"></i> CTC (Annual)
                            </div>
                            <div style={{ fontWeight: 600, color: '#0f172a', fontSize: '0.95rem' }}>{job.salary}</div>
                        </div>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                                <i className="fa fa-briefcase"></i> Experience
                            </div>
                            <div style={{ fontWeight: 600, color: '#0f172a', fontSize: '0.95rem' }}>{job.experience || 'Not specified'}</div>
                        </div>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                                <i className="far fa-calendar-alt"></i> Apply By
                            </div>
                            <div style={{ fontWeight: 600, color: '#0f172a', fontSize: '0.95rem' }}>10/08/2026</div>
                        </div>
                    </div>

                    {/* Tags and Action Buttons */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '1.5rem', marginBottom: '2.5rem' }}>
                        <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', alignItems: 'center' }}>
                            <span style={{ padding: '0.4rem 1rem', background: '#f1f5f9', color: '#475569', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 500 }}>Posted {job.posted}</span>
                            <span style={{ padding: '0.4rem 1rem', background: '#f1f5f9', color: '#475569', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 500 }}>{job.type}</span>
                            <span style={{ padding: '0.4rem 1rem', color: '#16a34a', fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                <i className="far fa-check-circle"></i> Actively Hiring
                            </span>
                            <span style={{ padding: '0.4rem 1rem', color: '#026bd6', fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                <i className="fa fa-bullseye"></i> Be An Early Applicant
                            </span>
                        </div>
                        
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <button style={{ width: '42px', height: '42px', borderRadius: '50%', border: '1px solid #e2e8f0', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', cursor: 'pointer' }}>
                                <i className="fa fa-share-alt"></i>
                            </button>
                            <button style={{ padding: '0.7rem 1.8rem', borderRadius: '50px', border: '1px solid #026bd6', color: '#026bd6', background: 'transparent', fontWeight: 600, cursor: 'pointer' }}>
                                Save Job
                            </button>
                            <button onClick={() => navigate('/login')} style={{ padding: '0.7rem 2.5rem', borderRadius: '50px', border: 'none', color: 'white', background: '#026bd6', fontWeight: 600, cursor: 'pointer' }}>
                                Apply Now
                            </button>
                        </div>
                    </div>

                    {/* Main Content Sections */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                        <section>
                            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem' }}>About the job</h2>
                            <p style={{ color: '#475569', lineHeight: 1.7, fontSize: '0.95rem', marginBottom: '1.2rem' }}>
                                {job.description}
                            </p>
                            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem' }}>Key responsibilities:</h3>
                            <ul style={{ color: '#475569', lineHeight: 1.7, fontSize: '0.95rem', paddingLeft: '1.2rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <li>Manage day-to-day store operations efficiently.</li>
                                <li>Lead, train, and motivate the store team.</li>
                                <li>Achieve monthly sales targets and business objectives.</li>
                                <li>Monitor inventory levels and coordinate stock replenishment.</li>
                                <li>Ensure high standards of visual merchandising and store presentation.</li>
                                <li>Handle customer queries and resolve complaints professionally.</li>
                                <li>Supervise billing, cash handling, and store documentation.</li>
                                <li>Prepare daily, weekly, and monthly sales reports.</li>
                                <li>Ensure compliance with company policies and operational standards.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem' }}>Skill(s) required</h2>
                            <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                                <span style={{ padding: '0.5rem 1.2rem', background: '#f1f5f9', color: '#475569', borderRadius: '50px', fontSize: '0.9rem', fontWeight: 500 }}>billing</span>
                                <span style={{ padding: '0.5rem 1.2rem', background: '#f1f5f9', color: '#475569', borderRadius: '50px', fontSize: '0.9rem', fontWeight: 500 }}>Operating system installation (Windows/Linux)</span>
                            </div>
                        </section>

                        <section>
                            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem' }}>Who Can Apply</h2>
                            <ul style={{ color: '#475569', lineHeight: 1.7, fontSize: '0.95rem', paddingLeft: '1.2rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <li>Candidates with 2–5 years of experience in retail store management.</li>
                                <li>Graduates from any recognized university.</li>
                                <li>Strong leadership and team management skills.</li>
                                <li>Experience in sales, inventory control, and customer service.</li>
                                <li>Knowledge of POS systems and MS Excel.</li>
                                <li>Excellent communication and decision-making abilities.</li>
                                <li>Candidates willing to work on-site in Goregaon East, Mumbai</li>
                            </ul>
                        </section>

                        <section>
                            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem' }}>Salary</h2>
                            <div style={{ color: '#475569', fontSize: '1rem', marginBottom: '1.2rem' }}>
                                Annual CTC: <span style={{ fontWeight: 600, color: '#0f172a' }}>₹ 1,80,000 - ₹ 3,00,000 / year</span>
                            </div>
                            <div style={{ color: '#475569', fontSize: '0.95rem' }}>
                                Annual CTC breakup:<br/>
                                <ol style={{ margin: '0.8rem 0 0 0', paddingLeft: '1.5rem', color: '#475569' }}>
                                    <li>Fixed pay: ₹ 1,80,000 - ₹ 3,00,000 / year</li>
                                </ol>
                            </div>
                        </section>

                        <section>
                            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem' }}>Perks</h2>
                            <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                                <span style={{ padding: '0.5rem 1.2rem', background: '#f1f5f9', color: '#475569', borderRadius: '50px', fontSize: '0.9rem', fontWeight: 500 }}>Certificate of Experience</span>
                            </div>
                        </section>
                        
                        <section>
                            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0f172a', marginBottom: '1rem' }}>About GreenLeaf Retail Ventures Pvt. Ltd</h2>
                            <p style={{ color: '#475569', lineHeight: 1.7, fontSize: '0.95rem' }}>
                                GreenLeaf Retail Ventures Pvt. Ltd. is a modern retail and e-commerce company offering fashion, lifestyle, home essentials, and consumer products. We focus on delivering quality products, exceptional customer experiences, and innovative retail solutions through both online and offline channels.
                            </p>
                        </section>
                    </div>

                    {/* Bottom Actions */}
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '3rem', paddingTop: '2.5rem', borderTop: '1px solid #f1f5f9' }}>
                        <button style={{ padding: '0.7rem 2rem', borderRadius: '50px', border: '1px solid #026bd6', color: '#026bd6', background: 'transparent', fontWeight: 600, cursor: 'pointer' }}>
                            Save Job
                        </button>
                        <button onClick={() => navigate('/login')} style={{ padding: '0.7rem 3rem', borderRadius: '50px', border: 'none', color: 'white', background: '#026bd6', fontWeight: 600, cursor: 'pointer' }}>
                            Apply Now
                        </button>
                    </div>
                </div>
            </main>

            {/* Similar Job Openings Section */}
            <section style={{ background: 'white', padding: '5rem 5%', width: '100%', borderTop: '1px solid #f1f5f9' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a', marginBottom: '3rem', textAlign: 'center' }}>Similar Job Openings</h2>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
                        {similarJobs.map((job, idx) => (
                            <div key={idx} style={{ background: 'white', borderRadius: '16px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', transition: 'transform 0.2s', cursor: 'pointer' }}>
                                <div style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: 500, marginBottom: '0.8rem' }}>{job.company}</div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '1.2rem', textTransform: 'capitalize', lineHeight: 1.4 }}>{job.title}</h3>
                                
                                <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                    <span style={{ fontSize: '0.9rem', color: '#475569', display: 'flex', alignItems: 'center', gap: '0.4rem' }}><i className="fa fa-map-marker-alt" style={{ color: '#026bd6' }}></i> {job.type}</span>
                                    <span style={{ fontSize: '0.9rem', color: '#475569', display: 'flex', alignItems: 'center', gap: '0.4rem' }}><i className="far fa-clock" style={{ color: '#026bd6' }}></i> {job.time}</span>
                                </div>
                                
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid #f1f5f9' }}>
                                    <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '1.05rem' }}>{job.salary}</span>
                                    <span style={{ fontSize: '0.85rem', color: '#64748b' }}>{job.posted}</span>
                                </div>
                                
                                <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '2rem', flex: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                    {job.description}
                                </p>
                                
                                <button onClick={() => navigate('/login')} style={{ width: '100%', padding: '0.8rem', borderRadius: '50px', border: '1px solid #026bd6', background: 'transparent', color: '#026bd6', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }} onMouseOver={(e) => {e.target.style.background = '#026bd6'; e.target.style.color = 'white'}} onMouseOut={(e) => {e.target.style.background = 'transparent'; e.target.style.color = '#026bd6'}}>
                                    Apply Now
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Signup CTA Banner */}
            <section style={{ background: 'linear-gradient(to right, #026bd6, #10b981)', padding: '4rem 5%', display: 'flex', justifyContent: 'center' }}>
                <div style={{ maxWidth: '900px', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
                    <h2 style={{ color: 'white', fontSize: '1.8rem', fontWeight: 700, margin: 0 }}>Looking For More Such Similar Opportunities?</h2>
                    <button onClick={() => navigate('/signup')} style={{ padding: '1rem 3rem', borderRadius: '50px', background: 'white', color: '#026bd6', border: 'none', fontWeight: 800, fontSize: '1.1rem', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.15)' }}>
                        Sign Up
                    </button>
                </div>
            </section>

            <Footer />

            {/* Floating WhatsApp Button */}
            <a href="https://wa.me/" target="_blank" rel="noreferrer" style={{ position: 'fixed', bottom: '2rem', right: '2rem', width: '60px', height: '60px', borderRadius: '50%', background: '#25D366', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', boxShadow: '0 4px 15px rgba(37, 211, 102, 0.4)', zIndex: 100, textDecoration: 'none' }}>
                <i className="fab fa-whatsapp"></i>
            </a>
        </div>
    );
};

export default JobDetails;
