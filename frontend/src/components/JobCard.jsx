import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const JobCard = ({ job, isLive }) => {
    const [applied, setApplied] = useState(false);
    const navigate = useNavigate();
    
    const formatTitle = (t) => {
        if (!t) return 'Software Engineer';
        const lower = t.toLowerCase();
        
        // Preserve seniority if present
        let seniority = '';
        if (lower.includes('senior') || lower.includes('sr.') || lower.match(/\bsr\b/)) seniority = 'Senior ';
        else if (lower.includes('lead') || lower.includes('principal')) seniority = 'Lead ';
        else if (lower.includes('junior') || lower.includes('jr.') || lower.match(/\bjr\b/)) seniority = 'Junior ';

        // Map to standard roles based on keywords
        let role = '';
        if (lower.includes('frontend') || lower.includes('front-end') || lower.includes('react') || lower.includes('angular') || lower.includes('vue') || lower.includes('ui developer')) role = 'Frontend Developer';
        else if (lower.includes('backend') || lower.includes('back-end') || lower.includes('node') || lower.includes('java') || lower.includes('spring') || lower.includes('python')) role = 'Backend Developer';
        else if (lower.includes('full stack') || lower.includes('fullstack') || lower.includes('full-stack') || lower.includes('mern') || lower.includes('mean')) role = 'Full Stack Engineer';
        else if (lower.includes('data') || lower.includes('analyst') || lower.includes('machine learning') || lower.includes('ai ')) role = 'Data Analyst';
        else if (lower.includes('devops') || lower.includes('sre') || lower.includes('cloud') || lower.includes('aws') || lower.includes('azure')) role = 'DevOps Engineer';
        else if (lower.includes('product manager') || lower.includes('product owner') || lower.includes('scrum')) role = 'Product Manager';
        else if (lower.includes('ui') || lower.includes('ux') || lower.includes('designer')) role = 'UI/UX Designer';
        else if (lower.includes('qa') || lower.includes('test') || lower.includes('quality')) role = 'QA Engineer';
        else if (lower.includes('system') || lower.includes('admin') || lower.includes('network')) role = 'Systems Administrator';
        else if (lower.includes('software') || lower.includes('engineer') || lower.includes('developer') || lower.includes('programmer')) role = 'Software Engineer';
        
        if (role) return seniority + role;
        
        // Fallback: clean up original title
        let cleanTitle = t.split(/[-|(|,]/)[0].trim();
        if (cleanTitle.length > 35) {
            return cleanTitle.substring(0, 32) + '...';
        }
        return cleanTitle || 'Software Engineer';
    };

    // Live jobs (from API) and Static jobs (from DB) have different schemas
    const title = isLive ? formatTitle(job.title) : job.title;
    const company = isLive ? job.company_name : job.company;
    const location = isLive ? job.location : job.location;
    const isRemote = isLive ? job.remote : job.location?.toLowerCase().includes('remote');
    const tags = isLive ? job.tags : [job.type, job.experience].filter(Boolean);
    const url = isLive ? job.url : '#';
    
    const salaryPackage = job.salary || (() => {
        let base = 4;
        const lowerExp = (job.experience || '').toLowerCase();
        const lowerTitle = (title || '').toLowerCase();
        if (lowerExp.includes('3-5') || lowerTitle.includes('senior')) base = 12;
        else if (lowerExp.includes('5+')) base = 18;
        else if (lowerExp.includes('1-3')) base = 8;
        const offset = (title.length % 5);
        return `₹${base + offset} - ${base + offset + 3} LPA`;
    })();
    
    const handleApply = () => {
        // Navigate to the new application page and pass job details
        navigate('/apply', { state: { jobTitle: title, company: company } });
    };

    return (
        <div className="job-card glass-card hover-lift" style={{ display: 'flex', flexDirection: 'column', padding: '1.5rem', borderRadius: '12px', background: 'var(--card-bg)', border: '1px solid var(--glass-border)', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', transition: 'all 0.3s ease' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--text-main)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {title}
                        {isLive && <span className="live-badge">Live</span>}
                    </h3>
                    <p style={{ color: 'var(--primary)', fontWeight: '500', fontSize: '0.95rem' }}>
                        <i className="fa fa-building" style={{ marginRight: '0.5rem' }}></i>
                        {company}
                    </p>
                </div>
                {isLive && job.company_logo && (
                    <img src={job.company_logo} alt={`${company} logo`} style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'contain', background: 'white', padding: '2px' }} />
                )}
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', color: 'var(--text-dim)', fontSize: '0.85rem' }}>
                <span><i className="fa fa-map-marker-alt" style={{ marginRight: '0.25rem' }}></i> {location || 'Not Specified'}</span>
                {isRemote && <span style={{ color: '#4caf50' }}><i className="fa fa-wifi" style={{ marginRight: '0.25rem' }}></i> Remote</span>}
                <span style={{ color: 'var(--primary)', fontWeight: '600' }}><i className="fa fa-money-bill-wave" style={{ marginRight: '0.25rem' }}></i> {salaryPackage}</span>
            </div>

            <div className="tags" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {tags && tags.slice(0, 3).map((tag, idx) => (
                    <span key={idx} style={{ padding: '0.25rem 0.75rem', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', borderRadius: '20px', fontSize: '0.75rem', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                        {tag}
                    </span>
                ))}
                {tags && tags.length > 3 && (
                    <span style={{ padding: '0.25rem 0.75rem', background: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-dim)', borderRadius: '20px', fontSize: '0.75rem', border: '1px solid var(--glass-border)' }}>
                        +{tags.length - 3} more
                    </span>
                )}
            </div>

            <div style={{ marginTop: 'auto' }}>
                {isLive && url && url !== '#' ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ display: 'block', textAlign: 'center', textDecoration: 'none', padding: '0.6rem', background: '#4caf50' }}>
                        Apply Externally
                    </a>
                ) : (
                    <button 
                        onClick={handleApply}
                        disabled={applied}
                        className="btn-primary" 
                        style={{ 
                            width: '100%', 
                            padding: '0.6rem',
                            background: applied ? '#388e3c' : '#4caf50',
                            cursor: applied ? 'default' : 'pointer',
                            opacity: applied ? 0.9 : 1
                        }}>
                        {applied ? <span><i className="fa fa-check" style={{ marginRight: '0.5rem' }}></i>Applied</span> : 'Easy Apply'}
                    </button>
                )}
            </div>
        </div>
    );
};

export default JobCard;
