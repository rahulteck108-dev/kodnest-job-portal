import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import '../index.css';

const faqsData = {
    Employee: [
        { q: "What is JobCliff?", a: "JobCliff is a premium job portal connecting jobseekers with top employers across various industries." },
        { q: "How do I create an account?", a: "Click on the 'Jobseeker' button in the navbar or go to the Signup page, fill in your details, and verify your email." },
        { q: "Is JobCliff free for jobseekers?", a: "Yes, JobCliff is 100% free for jobseekers to browse and apply for jobs." },
        { q: "How do I apply for a job?", a: "Once logged in, simply click on a job card and press the 'Apply Now' button." },
        { q: "How will I know if an employer viewed my resume?", a: "You will receive a notification in your dashboard and an email alert when an employer views your profile or resume." },
        { q: "How do I track my application status?", a: "You can track the status of all your applications from the 'Applied Jobs' section in your user dashboard." },
        { q: "Can I edit my profile after creating it?", a: "Yes, you can update your profile details, resume, and preferences anytime from your dashboard." },
        { q: "Will JobCliff guarantee a job?", a: "While we provide you with access to thousands of employers, hiring decisions are ultimately made by the companies." }
    ],
    Employer: [
        { q: "What is JobCliff?", a: "JobCliff is an advanced recruitment platform helping you find the right talent efficiently." },
        { q: "How do I create an account?", a: "Click on the 'Employer' button to sign up for an employer account." },
        { q: "Can I submit multiple openings ?", a: "Yes, as a registered employer, you can post and manage multiple job openings from your dashboard." }
    ],
    Tutor: [
        { q: "What is JobCliff?", a: "JobCliff also connects expert tutors with students and professionals looking to upskill." },
        { q: "How do I create an account?", a: "You can register as a tutor through our specialized partner portal." }
    ]
};

const Faqs = () => {
    const [activeTab, setActiveTab] = useState('Employee');
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFaq = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div style={{ background: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <TopBar />
            <Navbar />
            
            <main style={{ flex: 1, padding: '4rem 5%' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', background: 'white', borderRadius: '16px', padding: '3rem', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                    
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <div style={{ display: 'inline-block', border: '1px solid #e2e8f0', borderRadius: '50px', padding: '0.4rem 1.2rem', fontSize: '0.85rem', fontWeight: 600, color: '#475569', marginBottom: '1.5rem' }}>FAQs</div>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>Frequently Asked Questions</h1>
                        <p style={{ color: '#64748b', fontSize: '1.05rem', lineHeight: 1.6, maxWidth: '600px', margin: '0 auto' }}>
                            We understand you may have questions before getting started. To make things easier, we've gathered a list of the most frequently asked questions along with clear, straightforward answers.
                        </p>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center', borderBottom: '2px solid #e2e8f0', marginBottom: '2.5rem' }}>
                        {['Employee', 'Employer', 'Tutor'].map(tab => (
                            <button 
                                key={tab}
                                onClick={() => {
                                    setActiveTab(tab);
                                    setOpenIndex(null);
                                }}
                                style={{
                                    padding: '1rem 2rem',
                                    background: 'transparent',
                                    border: 'none',
                                    borderBottom: activeTab === tab ? '2px solid #026bd6' : '2px solid transparent',
                                    marginBottom: '-2px',
                                    color: activeTab === tab ? '#026bd6' : '#64748b',
                                    fontWeight: activeTab === tab ? 700 : 500,
                                    fontSize: '1.05rem',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {faqsData[activeTab].map((faq, idx) => (
                            <div key={idx} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
                                <button 
                                    onClick={() => toggleFaq(idx)}
                                    style={{ 
                                        width: '100%', 
                                        padding: '1.2rem 1.5rem', 
                                        background: 'white', 
                                        border: 'none', 
                                        display: 'flex', 
                                        justifyContent: 'space-between', 
                                        alignItems: 'center',
                                        cursor: 'pointer',
                                        textAlign: 'left',
                                        color: '#0f172a',
                                        fontWeight: 600,
                                        fontSize: '1.05rem'
                                    }}
                                >
                                    {faq.q}
                                    <i className={`fa fa-chevron-${openIndex === idx ? 'up' : 'down'}`} style={{ color: '#94a3b8', fontSize: '0.9rem' }}></i>
                                </button>
                                {openIndex === idx && (
                                    <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', background: 'white', color: '#475569', lineHeight: 1.6 }}>
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                </div>
            </main>
            
            <Footer />
        </div>
    );
};

export default Faqs;
