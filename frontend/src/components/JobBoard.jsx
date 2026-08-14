import React, { useState, useEffect } from 'react';
import JobCard from './JobCard';
import { API_URL } from '../data/constants';
// Using Live API via proxy

const JobBoard = () => {
    const [isLive, setIsLive] = useState(true);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchJobs();
    }, [isLive]);

    const fetchJobs = async () => {
        setLoading(true);
        setError(null);
        try {
            if (isLive) {
                // Fetch real live remote jobs from our backend proxy
                const response = await fetch(`${API_URL}/live-jobs`);
                const data = await response.json();
                setJobs(data.data || []);
            } else {
                // Fetch Static jobs from local Spring Boot DB
                // Fetch static jobs from Spring Boot DB
                const response = await fetch(`${API_URL}/jobs`);
                if (!response.ok) throw new Error('Failed to fetch from backend');
                const data = await response.json();
                setJobs(data || []);
            }
        } catch (err) {
            setError(isLive ? 'Failed to fetch live jobs.' : 'Failed to fetch static jobs. Is the backend running?');
            setJobs([]);
        } finally {
            setLoading(false);
        }
    };

    const filteredJobs = jobs.filter(job => {
        const query = search.toLowerCase();
        const title = isLive ? job.title : job.title;
        const company = isLive ? job.company_name : job.company;
        const location = isLive ? job.location : job.location;
        return title?.toLowerCase().includes(query) || 
               company?.toLowerCase().includes(query) || 
               location?.toLowerCase().includes(query);
    });

    return (
        <div style={{ width: '100%', paddingBottom: '50px' }}>
            <div className="section-title" id="jobs" style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '2rem', background: 'linear-gradient(to right, #9899c7, #8d4dca)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Job Board
                </h2>
                <div className="divider" style={{ width: '60px', height: '4px', background: 'var(--primary)', margin: '0.5rem auto', borderRadius: '2px' }}></div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button 
                        className={`btn-primary ${!isLive ? 'active' : ''}`} 
                        onClick={() => setIsLive(false)}
                        style={{ background: !isLive ? 'var(--primary)' : 'transparent', border: '1px solid var(--primary)', color: !isLive ? 'white' : 'var(--primary)' }}>
                        Static Jobs
                    </button>
                    <button 
                        className={`btn-primary ${isLive ? 'active' : ''}`} 
                        onClick={() => setIsLive(true)}
                        style={{ background: isLive ? 'var(--primary)' : 'transparent', border: '1px solid var(--primary)', color: isLive ? 'white' : 'var(--primary)' }}>
                        Live Jobs (100+)
                    </button>
                </div>

                <div style={{ display: 'flex', gap: '1rem', flex: 1, maxWidth: '400px' }}>
                    <div style={{ position: 'relative', width: '100%' }}>
                        <i className="fa fa-search" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }}></i>
                        <input 
                            type="text" 
                            placeholder="Filter jobs by title, company, or location..." 
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.5rem', borderRadius: '30px', border: '1px solid var(--glass-border)', background: 'var(--card-bg)', color: 'var(--text-main)' }}
                        />
                    </div>
                </div>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-dim)' }}>
                    <i className="fa fa-spinner fa-spin fa-3x" style={{ color: 'var(--primary)', marginBottom: '1rem' }}></i>
                    <p>Loading {isLive ? 'Live' : 'Static'} Jobs...</p>
                </div>
            ) : error ? (
                <div style={{ textAlign: 'center', padding: '3rem', background: 'rgba(244, 67, 54, 0.1)', border: '1px solid rgba(244, 67, 54, 0.3)', borderRadius: '12px', color: '#ff4d4d' }}>
                    <i className="fa fa-exclamation-triangle fa-2x" style={{ marginBottom: '1rem' }}></i>
                    <p>{error}</p>
                    <button className="btn-primary" onClick={fetchJobs} style={{ marginTop: '1rem' }}>Retry</button>
                </div>
            ) : filteredJobs.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-dim)' }}>
                    <p>No jobs found matching your criteria.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
                    {filteredJobs.map((job, idx) => (
                        <JobCard key={job.slug || job.id || idx} job={job} isLive={isLive} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default JobBoard;
