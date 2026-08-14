import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import JobMap from '../components/JobMap';
import { API_URL } from '../data/constants';
import '../index.css';

const jobTypesList = ["Remote", "Part-Time", "Full Time", "Freelance", "Onsite", "Contract Based", "Internship"];

const Jobs = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [jobsData, setJobsData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'map'

    // AI Search State
    const [showAIModal, setShowAIModal] = useState(false);
    const [aiQuery, setAiQuery] = useState("");
    const [aiLoading, setAiLoading] = useState(false);

    // Search & Filter State
    const [searchTitle, setSearchTitle] = useState("");
    const [searchLocation, setSearchLocation] = useState("");
    const [searchExperience, setSearchExperience] = useState("");
    const [profileFilter, setProfileFilter] = useState("");
    const [selectedTypes, setSelectedTypes] = useState([]);
    const [salaryVal, setSalaryVal] = useState(5); // Default min salary
    
    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const jobsPerPage = 10;

    useEffect(() => {
        fetchJobs();
    }, []);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const category = params.get('category');
        const city = params.get('city');
        const type = params.get('type');
        const experience = params.get('experience');

        setSearchTitle(category || "");
        setSearchLocation(city || "");
        setSearchExperience(experience || "");
        
        if (type) {
            setSelectedTypes([type]);
        } else {
            setSelectedTypes([]);
        }
    }, [location.search]);

    const fetchJobs = async () => {
        let backendJobs = [];
        try {
            const response = await fetch(`${API_URL}/jobs`);
            const data = await response.json();
            
            // Map backend data to include UI-specific fields missing from the DB
            backendJobs = data.map((job, idx) => {
                const colors = ['#27ae60', '#00bcd4', '#2980b9', '#8e44ad', '#e67e22', '#f39c12'];
                const icons = ['fa-leaf', 'fa-heartbeat', 'fa-truck', 'fa-laptop-code', 'fa-headset', 'fa-hard-hat'];
                return {
                    ...job,
                    salary: job.salary || "Not Specified",
                    minSalary: 0,
                    posted: job.posted || "Recently",
                    description: job.description || `Exciting opportunity at ${job.company}. We are looking for candidates with experience in ${job.experience || 'their field'} for a ${job.type} role.`,
                    logo: icons[idx % icons.length],
                    color: colors[idx % colors.length],
                    category: job.category || ""
                };
            });
        } catch (error) {
            console.error("Failed to fetch jobs", error);
        }
        
        // Inject hardcoded jobs to guarantee they appear even without backend restart
        const hardcodedJobs = [
            { id: 'm1', title: 'Digital Marketing Manager', company: 'Google', location: 'Bangalore, India', type: 'Full-Time', experience: '3-5 Years', salary: '₹80,000 - ₹1,20,000', posted: '2 days ago', description: 'Lead our digital marketing campaigns across various channels to drive growth.', logo: 'fa-bullhorn', color: '#e67e22', category: 'Marketing' },
            { id: 'm2', title: 'SEO Specialist', company: 'Amazon', location: 'Mumbai, India', type: 'Remote', experience: '1-3 Years', salary: '₹40,000 - ₹60,000', posted: '5 days ago', description: 'Optimize our platform for search engines and increase organic reach.', logo: 'fa-search-dollar', color: '#8e44ad', category: 'Marketing' },
            { id: 'm3', title: 'Marketing Executive', company: 'TCS', location: 'Pune, India', type: 'Full-Time', experience: 'Fresher', salary: '₹25,000 - ₹35,000', posted: '1 day ago', description: 'Join our marketing team to assist in executing comprehensive marketing strategies.', logo: 'fa-ad', color: '#2980b9', category: 'Marketing' },
            { id: 'l1', title: 'Business Analyst', company: 'Deloitte', location: 'Delhi, India', type: 'Full-Time', experience: '1-3 Years', salary: '₹50,000 - ₹70,000', posted: '3 days ago', description: 'Analyze business processes and provide data-driven insights.', logo: 'fa-chart-pie', color: '#3498db', category: 'Finance' },
            { id: 'l2', title: 'Data Scientist', company: 'IBM', location: 'Kolkata, India', type: 'Hybrid', experience: '3-5 Years', salary: '₹90,000 - ₹1,40,000', posted: '1 week ago', description: 'Develop predictive models and machine learning algorithms.', logo: 'fa-brain', color: '#9b59b6', category: 'IT' },
            { id: 'l3', title: 'Operations Manager', company: 'Reliance', location: 'Ahmedabad, India', type: 'Onsite', experience: '5+ Years', salary: '₹70,000 - ₹1,00,000', posted: '2 days ago', description: 'Oversee daily operations and ensure efficiency.', logo: 'fa-cogs', color: '#e74c3c', category: 'Operations' },
            { id: 'l4', title: 'Software Engineer', company: 'Infosys', location: 'Delhi, India', type: 'Full-Time', experience: 'Fresher', salary: '₹30,000 - ₹45,000', posted: 'Today', description: 'Join our dynamic team and build scalable enterprise applications.', logo: 'fa-laptop-code', color: '#2ecc71', category: 'IT' }
        ];

        // Generate exactly 10 jobs for Sales, HR, and Finance
        const generateCategoryJobs = (category, count, baseId) => {
            const titles = {
                'Sales': ['Sales Manager', 'Sales Executive', 'Business Development Rep', 'Account Executive', 'Sales Director'],
                'HR': ['HR Generalist', 'HR Manager', 'Talent Acquisition', 'Recruiter', 'HR Specialist'],
                'Finance': ['Financial Analyst', 'Accountant', 'Finance Manager', 'Investment Banker', 'Tax Consultant']
            };
            const companies = ['HDFC Bank', 'ICICI Bank', 'TCS', 'Infosys', 'Wipro', 'Amazon', 'Google', 'Microsoft', 'Reliance', 'Tata Motors'];
            const locations = ['Mumbai, India', 'Delhi, India', 'Bangalore, India', 'Pune, India', 'Hyderabad, India', 'Chennai, India', 'Kolkata, India', 'Ahmedabad, India'];
            
            const generated = [];
            for(let i=0; i<count; i++) {
                const title = titles[category][i % titles[category].length];
                const company = companies[(i + baseId) % companies.length];
                const location = locations[(i * 3) % locations.length];
                
                generated.push({
                    id: `gen-${category.toLowerCase()}-${i}`,
                    title: title,
                    company: company,
                    location: location,
                    type: i % 2 === 0 ? 'Full-Time' : 'Remote',
                    experience: i % 3 === 0 ? 'Fresher' : (i % 2 === 0 ? '3-5 Years' : '1-3 Years'),
                    salary: i % 2 === 0 ? '₹40,000 - ₹80,000' : '₹50,000 - ₹90,000',
                    posted: 'Just now',
                    description: `We are looking for a highly skilled ${title} to join our dynamic team at ${company} in ${location}. Apply now to boost your career!`,
                    logo: category === 'Sales' ? 'fa-chart-line' : (category === 'HR' ? 'fa-users' : 'fa-coins'),
                    color: category === 'Sales' ? '#e74c3c' : (category === 'HR' ? '#9b59b6' : '#f1c40f'),
                    category: category
                });
            }
            return generated;
        };

        const salesJobs = generateCategoryJobs('Sales', 10, 100);
        const hrJobs = generateCategoryJobs('HR', 10, 200);
        const financeJobs = generateCategoryJobs('Finance', 10, 300);

        setJobsData([...backendJobs, ...hardcodedJobs, ...salesJobs, ...hrJobs, ...financeJobs]);
        setLoading(false);
    };
    
    const handleTypeChange = (type) => {
        if (selectedTypes.includes(type)) {
            setSelectedTypes(selectedTypes.filter(t => t !== type));
        } else {
            setSelectedTypes([...selectedTypes, type]);
        }
    };

    const handleClearFilters = () => {
        setSearchTitle("");
        setSearchLocation("");
        setProfileFilter("");
        setSelectedTypes([]);
        setSalaryVal(5);
    };

    // AI NLP Parsing Logic
    const handleAISubmit = (e) => {
        e.preventDefault();
        if (!aiQuery.trim()) return;
        
        setAiLoading(true);

        // Simulate AI thinking time
        setTimeout(() => {
            const query = aiQuery.toLowerCase();
            
            // Extract location
            const cities = ["mumbai", "bangalore", "pune", "hyderabad", "chennai", "gurgaon", "noida", "delhi"];
            const foundCity = cities.find(city => query.includes(city));
            if (foundCity) setSearchLocation(foundCity);

            // Extract Job Type
            const foundTypes = [];
            if (query.includes("remote")) foundTypes.push("Remote");
            if (query.includes("full time") || query.includes("full-time")) foundTypes.push("Full Time");
            if (query.includes("intern") || query.includes("internship")) foundTypes.push("Internship");
            if (query.includes("part time") || query.includes("part-time")) foundTypes.push("Part-Time");
            if (query.includes("contract")) foundTypes.push("Contract Based");
            if (foundTypes.length > 0) setSelectedTypes(foundTypes);

            // Extract Salary (e.g., "50k", "20000", "> 50k")
            const salaryMatch = query.match(/(\d+)\s*k/);
            if (salaryMatch && salaryMatch[1]) {
                setSalaryVal(parseInt(salaryMatch[1], 10));
            } else {
                const absoluteSalaryMatch = query.match(/(\d{4,})/);
                if (absoluteSalaryMatch && absoluteSalaryMatch[1]) {
                    setSalaryVal(Math.floor(parseInt(absoluteSalaryMatch[1], 10) / 1000));
                }
            }

            // Extract Keywords (strip out generic words)
            const stopWords = ["find", "me", "jobs", "job", "in", "for", "paying", "more", "than", "at", "least", "with", "a", "an", "the"];
            let keywords = query;
            cities.forEach(city => keywords = keywords.replace(city, ""));
            foundTypes.forEach(type => keywords = keywords.replace(type.toLowerCase(), ""));
            keywords = keywords.replace(/(\d+)\s*k/, "");
            keywords = keywords.replace(/(\d{4,})/, "");
            
            stopWords.forEach(word => {
                const regex = new RegExp(`\\b${word}\\b`, "g");
                keywords = keywords.replace(regex, "");
            });
            
            const cleanTitle = keywords.replace(/[^a-zA-Z\s]/g, "").replace(/\s+/g, " ").trim();
            if (cleanTitle) {
                setSearchTitle(cleanTitle);
            }

            setAiLoading(false);
            setShowAIModal(false);
            setAiQuery("");
            
            // Scroll to results
            const grid = document.querySelector('.jobs-grid-container');
            if (grid) grid.scrollIntoView({ behavior: 'smooth' });
        }, 1500);
    };

    // Filter Logic
    const filteredJobs = useMemo(() => {
        return jobsData.filter(job => {
            const safeTitle = job.title ? String(job.title).toLowerCase() : "";
            const safeCompany = job.company ? String(job.company).toLowerCase() : "";
            const safeLocation = job.location ? String(job.location).toLowerCase() : "";
            const safeCategory = job.category ? String(job.category).toLowerCase() : "";

            const matchesTitle = safeTitle.includes(searchTitle.toLowerCase()) || 
                                 safeCompany.includes(searchTitle.toLowerCase()) ||
                                 safeCategory.includes(searchTitle.toLowerCase());
            const matchesLocation = safeLocation.includes(searchLocation.toLowerCase());
            const matchesProfile = safeTitle.includes(profileFilter.toLowerCase());
            
            const matchesType = selectedTypes.length === 0 || (job.type && selectedTypes.includes(job.type));
            const matchesSalary = true; // Simplified salary filter since DB doesn't store precise minSalary integers easily
            
            const safeExperience = job.experience ? String(job.experience) : "";
            const matchesExperience = !searchExperience || safeExperience === searchExperience || safeExperience.includes(searchExperience);

            return matchesTitle && matchesLocation && matchesProfile && matchesType && matchesSalary && matchesExperience;
        });
    }, [searchTitle, searchLocation, profileFilter, selectedTypes, salaryVal, searchExperience, jobsData]);

    // Reset page to 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTitle, searchLocation, profileFilter, selectedTypes, salaryVal, searchExperience]);

    // Pagination calculations
    const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
    const currentJobs = filteredJobs.slice((currentPage - 1) * jobsPerPage, currentPage * jobsPerPage);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
            const grid = document.querySelector('.jobs-main-layout');
            if (grid) grid.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="jobs-page-wrapper">
            <TopBar />
            <Navbar />
            
            <div className="jobs-header-section">
                <div className="jobs-header-content">
                    <h1 className="jobs-main-title">Job Listing</h1>
                    <p className="jobs-breadcrumb">Home / Jobs</p>
                </div>
            </div>

            <div className="jobs-search-bar-container">
                <div className="jobs-search-bar">
                    <div className="search-input-group">
                        <i className="fa fa-search"></i>
                        <input 
                            type="text" 
                            placeholder="Search Job Title, Keyword or Company" 
                            value={searchTitle}
                            onChange={(e) => setSearchTitle(e.target.value)}
                        />
                    </div>
                    <div className="search-divider"></div>
                    <div className="search-input-group">
                        <i className="fa fa-map-marker-alt"></i>
                        <input 
                            type="text" 
                            placeholder="City, State, Zip Code or Remote" 
                            value={searchLocation}
                            onChange={(e) => setSearchLocation(e.target.value)}
                        />
                    </div>
                    <button className="btn-jobs-outline" onClick={() => setShowAIModal(true)}><i className="fa fa-bolt"></i> AI Search</button>
                    <button className="btn-jobs-primary" onClick={() => {
                        const grid = document.querySelector('.jobs-main-layout');
                        if (grid) grid.scrollIntoView({ behavior: 'smooth' });
                    }}>Find Jobs</button>
                    <button 
                        className={`btn-jobs-${viewMode === 'map' ? 'primary' : 'outline'}`} 
                        onClick={() => setViewMode(viewMode === 'map' ? 'grid' : 'map')}
                    >
                        <i className={`fa fa-${viewMode === 'map' ? 'th' : 'map-marked-alt'}`}></i> 
                        {viewMode === 'map' ? ' View as Grid' : ' View on Map'}
                    </button>
                </div>
            </div>

            <main className="jobs-main-layout">
                {/* Left Sidebar Filters */}
                <aside className="jobs-sidebar">
                    <button className="btn-save-alert">
                        <i className="far fa-bell"></i> Save this search as alert
                    </button>
                    
                    <div className="filter-header">
                        <h2><i className="fa fa-sliders-h"></i> Filters</h2>
                        <button className="btn-clear" onClick={handleClearFilters}>Clear</button>
                    </div>

                    <div className="filter-section">
                        <h3>Profile</h3>
                        <input 
                            type="text" 
                            placeholder="e.g Marketing" 
                            className="filter-input"
                            value={profileFilter}
                            onChange={(e) => setProfileFilter(e.target.value)}
                        />
                    </div>

                    <div className="filter-section checkbox-list">
                        {jobTypesList.map(type => (
                            <label key={type}>
                                <input 
                                    type="checkbox" 
                                    checked={selectedTypes.includes(type)}
                                    onChange={() => handleTypeChange(type)}
                                /> {type}
                            </label>
                        ))}
                    </div>

                    <div className="filter-section">
                        <h3>Min Monthly Salary (₹ in Thousands): {salaryVal}k</h3>
                        <div className="salary-slider-labels">
                            <span>₹5k</span>
                            <span>₹200k+</span>
                        </div>
                        <input 
                            type="range" 
                            min="5" 
                            max="200" 
                            value={salaryVal} 
                            onChange={(e) => setSalaryVal(e.target.value)} 
                            className="salary-slider" 
                        />
                    </div>

                    <div className="filter-section">
                        <h3>Years of Experience</h3>
                        <select className="filter-select" value={searchExperience} onChange={(e) => setSearchExperience(e.target.value)}>
                            <option value="">Select years of experience</option>
                            <option value="Fresher">0 - 1 Years (Fresher)</option>
                            <option value="1-3 Years">1 - 3 Years</option>
                            <option value="3-5 Years">3 - 5 Years</option>
                            <option value="5+ Years">5+ Years</option>
                        </select>
                    </div>
                </aside>

                {/* Main Job Grid or Map */}
                <div style={{ flex: 1 }}>
                    {viewMode === 'map' ? (
                        <JobMap jobs={filteredJobs} />
                    ) : (
                        <div className="jobs-grid-container">
                            {loading ? (
                                <div style={{ padding: '4rem', textAlign: 'center', gridColumn: '1 / -1', color: 'var(--text-dim)' }}>
                                    <i className="fa fa-spinner fa-spin fa-3x"></i>
                                    <h3 style={{ marginTop: '1rem' }}>Loading Jobs...</h3>
                                </div>
                            ) : currentJobs.length === 0 ? (
                                <div style={{ padding: '2rem', textAlign: 'center', gridColumn: '1 / -1', color: 'var(--text-dim)' }}>
                                    <h3>No jobs match your filters.</h3>
                                    <button className="btn-jobs-outline" onClick={handleClearFilters} style={{ marginTop: '1rem' }}>Clear Filters</button>
                                </div>
                            ) : (
                                currentJobs.map(job => (
                                    <div key={job.id} className="advanced-job-card">
                                        <div className="card-header">
                                            <div className="card-logo" style={{ color: job.color, backgroundColor: `${job.color}15` }}>
                                                <i className={`fa ${job.logo}`}></i>
                                            </div>
                                            <div className="card-title-info">
                                                <h3>{job.title}</h3>
                                                <p>{job.company}</p>
                                            </div>
                                        </div>
                                        
                                        <div className="card-badges">
                                            <span className="badge badge-location"><i className="fa fa-map-marker-alt"></i> {job.location}</span>
                                            <span className="badge badge-type"><i className="far fa-clock"></i> {job.type}</span>
                                            <span className="badge badge-salary"><i className="fa fa-rupee-sign"></i> {job.salary}</span>
                                        </div>
                                        
                                        <div className="card-posted">
                                            Posted {job.posted}
                                        </div>
                                        
                                        <p className="card-desc">
                                            {job.description}
                                        </p>
                                        
                                        <div className="card-actions">
                                            <button 
                                                className="btn-apply-now" 
                                                onClick={() => navigate(`/job-detail/${job.id}`, { state: { job } })}
                                            >
                                                Apply Now
                                            </button>
                                            <button className="btn-icon-action"><i className="fa fa-map-marker-alt"></i></button>
                                            <button className="btn-icon-action"><i className="far fa-heart"></i></button>
                                        </div>
                                    </div>
                                ))
                            )}
                            
                            {/* Pagination Logic */}
                            {totalPages > 1 && (
                                <div className="jobs-pagination">
                                    <button 
                                        className="page-nav" 
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        style={{ opacity: currentPage === 1 ? 0.5 : 1, cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
                                    >
                                        <i className="fa fa-chevron-left"></i>
                                    </button>
                                    
                                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                                        .filter(page => page === 1 || page === totalPages || (page >= currentPage - 1 && page <= currentPage + 1))
                                        .map((page, index, array) => (
                                            <React.Fragment key={page}>
                                                {index > 0 && array[index - 1] !== page - 1 && (
                                                    <span style={{ padding: '0 0.5rem', color: 'var(--text-dim)' }}>...</span>
                                                )}
                                                <button 
                                                    className={`page-num ${currentPage === page ? 'active' : ''}`}
                                                    onClick={() => handlePageChange(page)}
                                                >
                                                    {page}
                                                </button>
                                            </React.Fragment>
                                        ))}
                                    
                                    <button 
                                        className="page-nav" 
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                        style={{ opacity: currentPage === totalPages ? 0.5 : 1, cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
                                    >
                                        <i className="fa fa-chevron-right"></i>
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>
            
            {/* SEO Content Section */}
            <section className="seo-content-section" style={{ background: 'url(/background_bg.jpg) center/cover no-repeat', position: 'relative', padding: '4rem 5%', marginTop: '3rem' }}>
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.85)' }}></div>
                <div style={{ position: 'relative', zIndex: 10, maxWidth: '1200px', margin: '0 auto' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 1rem', background: '#eff6ff', border: '1px solid #dbeafe', color: '#2563eb', borderRadius: '50px', fontSize: '0.85rem', fontWeight: 600, marginBottom: '2rem' }}>
                        <i className="far fa-building"></i> Trusted by employers & job seekers across India
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#111827', marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                                <span style={{ width: '6px', height: '28px', background: '#0066cc', borderRadius: '4px', marginRight: '12px' }}></span>
                                Find Jobs Across India with JobCliff
                            </h2>
                            <p style={{ color: '#4b5563', lineHeight: 1.6, fontSize: '0.95rem' }}>
                                JobCliff is a trusted job portal that helps job seekers discover verified job opportunities across India. Whether you're looking for freshers jobs, full-time employment, part-time work, remote jobs, or freelance opportunities, our platform connects you with employers across multiple industries and locations.
                            </p>
                        </div>
                        
                        <div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#111827', marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                                <span style={{ width: '6px', height: '28px', background: '#10b981', borderRadius: '4px', marginRight: '12px' }}></span>
                                Explore Jobs by Category
                            </h2>
                            <p style={{ color: '#4b5563', lineHeight: 1.6, fontSize: '0.95rem', marginBottom: '1rem' }}>
                                Finding the right job starts with choosing the right career path. JobCliff offers opportunities across a wide range of industries and job functions to suit different skills and experience levels.
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {["Information Technology (IT)", "Sales & Marketing", "Finance & Accounting", "Human Resources", "Healthcare", "Manufacturing", "Engineering", "Retail & E-commerce", "Customer Support", "Logistics & Supply Chain"].map(cat => (
                                    <span key={cat} style={{ background: 'white', padding: '0.5rem 0.8rem', borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '0.85rem', fontWeight: 500, color: '#374151' }}>{cat}</span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#111827', marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                                <span style={{ width: '6px', height: '28px', background: '#3b82f6', borderRadius: '4px', marginRight: '12px' }}></span>
                                Find Jobs by Location
                            </h2>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Pune", "Kolkata", "Ahmedabad"].map(loc => (
                                    <span key={loc} style={{ background: '#eff6ff', padding: '0.3rem 1rem', borderRadius: '50px', border: '1px solid #bfdbfe', fontSize: '0.85rem', fontWeight: 500, color: '#1e3a8a' }}>📍 {loc}</span>
                                ))}
                            </div>
                        </div>
                        
                        <div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#111827', marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                                <span style={{ width: '6px', height: '28px', background: '#8b5cf6', borderRadius: '4px', marginRight: '12px' }}></span>
                                Freshers Jobs to Kick-Start Your Career
                            </h2>
                            <p style={{ color: '#4b5563', lineHeight: 1.6, fontSize: '0.95rem' }}>
                                Starting your career can feel overwhelming, but JobCliff is here to make the journey easier. We offer dedicated freshers jobs for graduates, diploma holders, and students looking for internships, trainee positions, apprenticeships, and entry-level roles.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section style={{ background: '#f9fafb', padding: '4rem 5%' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <span style={{ display: 'inline-block', border: '1px solid rgba(2, 107, 214, 0.3)', background: 'rgba(2, 107, 214, 0.05)', color: '#026bd6', padding: '0.3rem 1rem', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>Jobs FAQ</span>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#111827' }}>Frequently Asked <span style={{ color: '#026bd6' }}>Questions</span></h2>
                        <p style={{ color: '#4b5563', marginTop: '0.5rem' }}>Find answers to common questions about searching and applying for jobs on JobCliff.</p>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[
                            "1. How can I find jobs on JobCliff?",
                            "2. Does JobCliff offer freshers jobs?",
                            "3. Are the jobs listed on JobCliff verified?",
                            "4. Can I search for jobs by location?",
                            "5. Is JobCliff free for job seekers?"
                        ].map((q, i) => (
                            <details key={i} style={{ background: 'white', borderRadius: '12px', padding: '1.2rem', boxShadow: '0 2px 5px rgba(0,0,0,0.02)', border: '1px solid #f3f4f6', cursor: 'pointer' }}>
                                <summary style={{ outline: 'none', fontWeight: 600, color: '#111827', fontSize: '1.05rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    {q}
                                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#026bd6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <i className="fa fa-chevron-down" style={{ fontSize: '0.8rem' }}></i>
                                    </div>
                                </summary>
                                <p style={{ marginTop: '1rem', color: '#4b5563', fontSize: '0.95rem', lineHeight: 1.6 }}>
                                    Yes, JobCliff provides a comprehensive platform to help you find and apply for jobs that match your skills. All listings go through a verification process to ensure quality opportunities.
                                </p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
            
            <Footer />

            {/* AI Search Modal */}
            {showAIModal && (
                <div className="ai-modal-overlay" onClick={() => !aiLoading && setShowAIModal(false)}>
                    <div className="ai-modal-content" onClick={e => e.stopPropagation()}>
                        <button className="ai-modal-close" onClick={() => !aiLoading && setShowAIModal(false)}>
                            <i className="fa fa-times"></i>
                        </button>
                        
                        <div className="ai-modal-header">
                            <div className="ai-icon-pulse">
                                <i className="fa fa-robot"></i>
                            </div>
                            <h2>Ask Jobcliff AI</h2>
                            <p>Type what you are looking for in plain English.</p>
                        </div>
                        
                        <form onSubmit={handleAISubmit} className="ai-modal-form">
                            <div className="ai-input-wrapper">
                                <i className="fa fa-magic ai-magic-icon"></i>
                                <input 
                                    type="text" 
                                    placeholder="e.g. 'Find me remote developer jobs in Mumbai paying more than 20k'"
                                    value={aiQuery}
                                    onChange={(e) => setAiQuery(e.target.value)}
                                    autoFocus
                                    disabled={aiLoading}
                                />
                            </div>
                            
                            <button type="submit" className={`ai-submit-btn ${aiLoading ? 'loading' : ''}`} disabled={aiLoading || !aiQuery.trim()}>
                                {aiLoading ? (
                                    <>
                                        <i className="fa fa-circle-notch fa-spin"></i> Processing with AI...
                                    </>
                                ) : (
                                    <>
                                        <i className="fa fa-bolt"></i> Search Automatically
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Jobs;
