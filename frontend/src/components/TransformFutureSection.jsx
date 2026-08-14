import React from 'react';
import { useNavigate } from 'react-router-dom';

const TransformFutureSection = () => {
    const navigate = useNavigate();

    const filters = [
        'All', 'Remote Jobs', 'Part-Time', 'Freelance', 'Full-Time', 'Freshers'
    ];

    return (
        <section style={{ padding: '5rem 5% 2rem 5%', background: '#f8fafc' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>
                Ready to <span style={{ color: '#4ade80' }}>Transform Your Future?</span>
            </h2>
            <p style={{ color: '#64748b', fontSize: '1.1rem', lineHeight: 1.6, maxWidth: '800px', marginBottom: '2.5rem' }}>
                Build a stable, dignified career with skills, support, and opportunities through Kodnest Job Portal's training programs and job vacancies for better growth.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    {filters.map((filter, index) => (
                        <button 
                            key={index}
                            onClick={() => navigate(`/jobs?category=${filter === 'All' ? '' : filter}`)}
                            style={{
                                padding: '0.6rem 1.5rem',
                                borderRadius: '30px',
                                background: index === 0 ? '#4ade80' : 'white',
                                color: index === 0 ? 'white' : '#64748b',
                                border: index === 0 ? 'none' : '1px solid #e2e8f0',
                                fontWeight: index === 0 ? 600 : 500,
                                fontSize: '0.95rem',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                boxShadow: index === 0 ? '0 4px 10px rgba(74, 222, 128, 0.3)' : 'none'
                            }}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                <button 
                    onClick={() => navigate('/jobs')}
                    style={{
                        padding: '0.6rem 1.5rem',
                        borderRadius: '30px',
                        background: '#4ade80',
                        color: 'white',
                        border: 'none',
                        fontWeight: 600,
                        fontSize: '0.95rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        boxShadow: '0 4px 10px rgba(74, 222, 128, 0.3)'
                    }}
                >
                    View All <i className="fa fa-chevron-right" style={{ fontSize: '0.8rem' }}></i>
                </button>
            </div>
        </section>
    );
};

export default TransformFutureSection;
