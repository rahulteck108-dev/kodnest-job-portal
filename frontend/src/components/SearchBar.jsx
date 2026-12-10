import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

const SearchBar = () => {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [location, setLocation] = useState('');
    const [jobType, setJobType] = useState('');
    const [salary, setSalary] = useState('');
    const [experience, setExperience] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        // Construct query parameters
        const params = new URLSearchParams();
        if (title) params.append('category', title);
        if (location) params.append('city', location);
        
        // Navigate to Jobs page with filters
        navigate(`/jobs?${params.toString()}`);
    };

    return (
        <div className="job-search-panel" style={{
            background: 'white',
            borderRadius: '16px',
            padding: '2.5rem',
            margin: '-4rem 5% 3rem 5%',
            position: 'relative',
            zIndex: 30,
            boxShadow: '0 10px 40px rgba(0,0,0,0.08)'
        }}>
            <h2 style={{ textAlign: 'center', color: '#0f172a', marginBottom: '2rem', fontSize: '1.8rem', fontWeight: 700 }}>
                Start Your Job Search in India
            </h2>
            
            <form onSubmit={handleSearch}>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', alignItems: 'stretch', flexWrap: 'wrap' }}>
                    <div style={{ flex: '1 1 30%', position: 'relative', minWidth: '250px' }}>
                        <i className="fa fa-search" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }}></i>
                        <input 
                            type="text" 
                            placeholder="Search Job Title, Keyword or Company" 
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            style={{ width: '100%', padding: '1rem 1rem 1rem 2.8rem', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '1rem', outline: 'none' }}
                        />
                    </div>
                    
                    <div style={{ width: '1px', background: '#e2e8f0', margin: '0 0.5rem' }}></div>
                    
                    <div style={{ flex: '1 1 30%', position: 'relative', minWidth: '250px' }}>
                        <i className="fa fa-map-marker-alt" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }}></i>
                        <input 
                            type="text" 
                            placeholder="City, State, Zip Code or Remote" 
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            style={{ width: '100%', padding: '1rem 1rem 1rem 2.8rem', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '1rem', outline: 'none' }}
                        />
                    </div>
                    
                    <div style={{ display: 'flex', gap: '1rem', flex: '1 1 auto', minWidth: '250px' }}>
                        <button type="submit" style={{ flex: 1, padding: '1rem', background: '#026bd6', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', transition: 'background 0.2s' }}>
                            Find Jobs
                        </button>
                        <button type="button" onClick={() => navigate('/jobs')} style={{ flex: 1, padding: '1rem', background: 'transparent', color: '#026bd6', border: '2px solid #026bd6', borderRadius: '8px', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                            <i className="fa fa-bolt"></i> AI Search
                        </button>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: '200px' }}>
                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#0f172a', marginBottom: '0.5rem' }}>Job Type</label>
                        <select 
                            value={jobType} 
                            onChange={(e) => setJobType(e.target.value)}
                            style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '0.95rem', color: '#475569', outline: 'none' }}
                        >
                            <option value="">Select</option>
                            <option value="Full Time">Full Time</option>
                            <option value="Part-Time">Part-Time</option>
                            <option value="Remote">Remote</option>
                            <option value="Internship">Internship</option>
                        </select>
                    </div>
                    
                    <div style={{ flex: 1, minWidth: '200px' }}>
                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#0f172a', marginBottom: '0.5rem' }}>Monthly Salary (₹ in Thousands)</label>
                        <select 
                            value={salary} 
                            onChange={(e) => setSalary(e.target.value)}
                            style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '0.95rem', color: '#475569', outline: 'none' }}
                        >
                            <option value="">Select</option>
                            <option value="10">10k+</option>
                            <option value="25">25k+</option>
                            <option value="50">50k+</option>
                            <option value="100">100k+</option>
                        </select>
                    </div>
                    
                    <div style={{ flex: 1, minWidth: '200px' }}>
                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#0f172a', marginBottom: '0.5rem' }}>Years of Experience</label>
                        <select 
                            value={experience} 
                            onChange={(e) => setExperience(e.target.value)}
                            style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '0.95rem', color: '#475569', outline: 'none' }}
                        >
                            <option value="">Select years of experience</option>
                            <option value="0">Fresher (0 years)</option>
                            <option value="1">1-3 Years</option>
                            <option value="3">3-5 Years</option>
                            <option value="5">5+ Years</option>
                        </select>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default SearchBar;
