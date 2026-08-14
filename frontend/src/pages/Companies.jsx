import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import JobCard from '../components/JobCard';
import '../index.css';

const Companies = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                // Switching to Arbeitnow API which doesn't have strict Cloudflare device-time blocks
                const response = await fetch('https://www.arbeitnow.com/api/job-board-api');
                if (!response.ok) throw new Error('Network response was not ok');
                const json = await response.json();
                
                const mappedJobs = json.data.map((job, index) => ({
                    id: `arbeitnow-${index}`,
                    title: job.title,
                    company: job.company_name,
                    company_name: job.company_name,
                    location: job.location,
                    salary: 'Not Disclosed', // Arbeitnow usually doesn't provide explicit salary easily
                    tags: job.tags || [],
                    company_logo: null, // Arbeitnow doesn't always provide a direct logo URL
                    logo: null,
                    url: job.url,
                    remote: job.remote,
                    description: job.description?.replace(/<[^>]+>/g, '').substring(0, 500) + '...'
                }));
                
                setJobs(mappedJobs);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    return (
        <div className="companies-page-wrapper">
            <TopBar />
            <Navbar />
            
            <main className="companies-main">
                <div className="companies-header text-center" style={{ textAlign: 'center' }}>
                    <h1 className="companies-title" style={{ textAlign: 'center' }}>
                        Explore Top Companies <span>Hiring Across India</span>
                    </h1>
                    <p className="companies-subtitle" style={{ textAlign: 'center', margin: '0 auto' }}>
                        Discover 100+ live remote jobs from top employers worldwide!
                    </p>
                </div>

                <div className="live-jobs-container" style={{ marginTop: '3rem' }}>
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '5rem 0' }}>
                            <div className="spinner" style={{ width: '50px', height: '50px', border: '5px solid var(--glass-border)', borderTop: '5px solid #026bd6', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }}></div>
                            <h3 style={{ marginTop: '1.5rem', color: 'var(--text-main)' }}>Fetching Live API Jobs...</h3>
                        </div>
                    ) : error ? (
                        <div style={{ textAlign: 'center', color: 'red', padding: '3rem' }}>
                            <h3>Error loading jobs: {error}</h3>
                        </div>
                    ) : (
                        <div className="jobs-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
                            {jobs.map(job => (
                                <JobCard key={job.id} job={job} isLive={true} />
                            ))}
                        </div>
                    )}
                </div>
            </main>
            
            <style>{`
                @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
            `}</style>
            
            <Footer />
        </div>
    );
};

export default Companies;
