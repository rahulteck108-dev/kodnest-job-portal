import React, { useEffect, useState, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TopBar from '../components/TopBar';
import Banner from '../components/Banner';
import SearchBar from '../components/SearchBar';
import TrendingSection from '../components/TrendingSection';
import TransformFutureSection from '../components/TransformFutureSection';
import TestimonialSection from '../components/TestimonialSection';

const Home = () => {
    return (
        <>
            <TopBar />
            <Navbar />
            <main>
                <Banner />
                <SearchBar />
                <TrendingSection />
                <TransformFutureSection />
                <TestimonialSection />

                {/* Resume CTA Section */}
                <section className="resume-cta-section" style={{ padding: '5rem 5%', background: 'white' }}>
                    <div className="resume-cta-card" style={{
                        maxWidth: '1200px', margin: '0 auto', background: '#eff6ff', 
                        borderRadius: '24px', padding: '4rem', display: 'flex', 
                        alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '3rem'
                    }}>
                        <div style={{ flex: '1 1 500px' }}>
                            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>
                                No resume? <span style={{ color: '#026bd6' }}>No problem.</span>
                            </h2>
                            <p style={{ color: '#475569', fontSize: '1.2rem', marginBottom: '2rem' }}>
                                Let us help you create one.
                            </p>
                            
                            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2.5rem', color: '#334155' }}>
                                <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '1.05rem', fontWeight: 500 }}>
                                    <div style={{ width: '10px', height: '10px', background: '#026bd6', borderRadius: '50%' }}></div>
                                    Build a Professional Resume in Minutes
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '1.05rem', fontWeight: 500 }}>
                                    <div style={{ width: '10px', height: '10px', background: '#026bd6', borderRadius: '50%' }}></div>
                                    Download Your Resume Instantly
                                </li>
                            </ul>
                            
                            <button 
                                onClick={() => window.location.href = '/resume-maker'}
                                style={{ 
                                    background: '#026bd6', color: 'white', padding: '1rem 2rem', 
                                    border: 'none', borderRadius: '8px', fontSize: '1.1rem', 
                                    fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                                    boxShadow: '0 4px 14px rgba(2, 107, 214, 0.4)'
                                }}
                            >
                                Build my resume <i className="fa fa-arrow-right"></i>
                            </button>
                        </div>
                        
                        <div style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center' }}>
                            <img 
                                src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=600&q=80" 
                                alt="Resume Builder" 
                                style={{ width: '100%', maxWidth: '450px', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', objectFit: 'cover', height: '350px' }}
                            />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
};

export default Home;
