import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { practiceData, studyMaterial, detailedNotesDB } from '../data/constants';

const TopicPage = ({ title, category }) => {
    const [activeTab, setActiveTab] = useState('practice');
    const [selectedMaterial, setSelectedMaterial] = useState(null);
    
    const flatProblems = practiceData[category] || [];
    const subTopics = Array.from(new Set(flatProblems.map(p => p.topic))).sort();
    const [activeSubTopic, setActiveSubTopic] = useState(subTopics.length > 0 ? subTopics[0] : '');

    useEffect(() => {
        if(subTopics.length > 0 && !subTopics.includes(activeSubTopic)) {
            setActiveSubTopic(subTopics[0]);
        }
    }, [category, flatProblems]);

    const problems = flatProblems.filter(p => p.topic === activeSubTopic);
    const materials = studyMaterial[category] || [];

    const handleProgressToggle = (problem) => {
        // Logic for toggling progress
    };

    return (
        <>
            <canvas id="three-bg"></canvas>
            <div className="bg-glow"></div>
            <Navbar />
            
            <header className="page-header" style={{ padding: '6rem 2rem 2rem', textAlign: 'center' }}>
                <div className="icon-box" style={{ width: '60px', height: '60px', fontSize: '2rem', margin: '0 auto 1rem', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)' }}>
                    <i className={`fa fa-${category === 'DSA' ? 'code' : category === 'HR' ? 'users' : 'laptop-code'}`}></i>
                </div>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', background: 'linear-gradient(to right, #9899c7, #8d4dca)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    {title}
                </h1>
            </header>

            <main className="container" style={{ paddingBottom: '100px' }}>
                <div className="tab-container" style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', justifyContent: 'center' }}>
                    <button className={`btn-primary ${activeTab === 'practice' ? 'active' : ''}`} onClick={() => setActiveTab('practice')}
                            style={{ background: activeTab === 'practice' ? 'var(--primary)' : 'transparent', border: '1px solid var(--primary)', color: activeTab === 'practice' ? 'white' : 'var(--primary)' }}>
                        Practice Problems
                    </button>
                    <button className={`btn-primary ${activeTab === 'study' ? 'active' : ''}`} onClick={() => setActiveTab('study')}
                            style={{ background: activeTab === 'study' ? 'var(--primary)' : 'transparent', border: '1px solid var(--primary)', color: activeTab === 'study' ? 'white' : 'var(--primary)' }}>
                        Study Material
                    </button>
                </div>

                {activeTab === 'practice' && (
                    <>
                        {subTopics.length > 0 && (
                            <div style={{ 
                                display: 'flex', gap: '0.8rem', marginBottom: '1.5rem', 
                                flexWrap: 'wrap', justifyContent: 'center' 
                            }}>
                                {subTopics.map(topic => (
                                    <button 
                                        key={topic} 
                                        onClick={() => setActiveSubTopic(topic)}
                                        style={{
                                            padding: '0.5rem 1rem', 
                                            borderRadius: '20px',
                                            border: `1px solid ${activeSubTopic === topic ? 'var(--primary)' : 'rgba(255,255,255,0.2)'}`,
                                            background: activeSubTopic === topic ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                                            color: activeSubTopic === topic ? 'var(--primary)' : 'var(--text-main)',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s ease'
                                        }}
                                    >
                                        {topic}
                                    </button>
                                ))}
                            </div>
                        )}
                        <div className="glass-card">
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                    <th style={{ padding: '1rem' }}>Status</th>
                                    <th style={{ padding: '1rem' }}>Topic</th>
                                    <th style={{ padding: '1rem' }}>Problem</th>
                                    <th style={{ padding: '1rem' }}>Difficulty</th>
                                </tr>
                            </thead>
                            <tbody>
                                {problems.map((p, idx) => (
                                    <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <td style={{ padding: '1rem' }}>
                                            <input type="checkbox" onChange={() => handleProgressToggle(p)} />
                                        </td>
                                        <td style={{ padding: '1rem', color: 'var(--text-dim)' }}>{p.topic}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <a href={p.link} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>{p.problem || p.title}</a>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{ padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.85rem', background: p.difficulty === 'Easy' ? 'rgba(76, 175, 80, 0.1)' : p.difficulty === 'Medium' ? 'rgba(255, 152, 0, 0.1)' : 'rgba(244, 67, 54, 0.1)', color: p.difficulty === 'Easy' ? '#4caf50' : p.difficulty === 'Medium' ? '#ff9800' : '#f44336' }}>
                                                {p.difficulty}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    </>
                )}

                {activeTab === 'study' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                        {materials.map((m, idx) => (
                            <div key={idx} className="glass-card hover-lift" style={{ cursor: 'pointer' }} onClick={() => setSelectedMaterial(m.title)}>
                                <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>{m.title}</h3>
                                <p style={{ color: 'var(--text-dim)', marginBottom: '1rem', fontSize: '0.9rem' }}>{m.desc}</p>
                                <ul style={{ listStylePosition: 'inside', color: 'var(--text-main)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                                    {m.items.map((item, i) => <li key={i}>{item}</li>)}
                                </ul>
                                <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
                                    <span style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 'bold' }}>Read Notes →</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {selectedMaterial && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center',
                    padding: '2rem'
                }} onClick={() => setSelectedMaterial(null)}>
                    <div className="glass-card" style={{
                        maxWidth: '800px', width: '100%', maxHeight: '80vh', overflowY: 'auto',
                        padding: '2rem', borderRadius: '16px', position: 'relative'
                    }} onClick={(e) => e.stopPropagation()}>
                        <button onClick={() => setSelectedMaterial(null)} style={{
                            position: 'absolute', top: '1rem', right: '1rem', background: 'transparent',
                            border: 'none', color: 'var(--text-main)', fontSize: '1.5rem', cursor: 'pointer'
                        }}>×</button>
                        <h2 style={{ color: 'var(--primary)', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                            {selectedMaterial} Notes
                        </h2>
                        <div dangerouslySetInnerHTML={{ __html: detailedNotesDB[selectedMaterial] || '<p>No detailed notes available yet.</p>' }}></div>
                    </div>
                </div>
            )}
        </>
    );
};

export default TopicPage;
