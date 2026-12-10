import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import '../index.css';

const blogsData = [
    {
        id: 1,
        title: "Technical Skills for a Resume in 2026",
        date: "26/06/2026, 18:24:44",
        readTime: "1 min read",
        category: "Skills",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        title: "Remote Work in India: How It’s Shaping the Job Market in 2026",
        date: "26/06/2026, 18:23:03",
        readTime: "1 min read",
        category: "Job",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "Remote Internships in India 2026: Pros, Cons & How to Find Legitimate Opportunities",
        date: "26/06/2026, 18:21:03",
        readTime: "1 min read",
        category: "Internship",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        title: "The Employer Branding Playbook: How Small Companies Can Attract Top Talent",
        date: "26/06/2026, 18:17:40",
        readTime: "1 min read",
        category: "Employers",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        title: "India Jobs Report 2026: Key Hiring Trends & Fastest-Growing Sectors",
        date: "26/06/2026, 18:15:28",
        readTime: "1 min read",
        category: "News",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        title: "How to Change Your Career in 6 Months with Online Courses",
        date: "20/06/2026, 18:40:11",
        readTime: "1 min read",
        category: "Online Courses",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        title: "How to Crack an AI-Powered Interview: What Freshers Must Know",
        date: "25/06/2026, 18:38:54",
        readTime: "1 min read",
        category: "Skills",
        image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        title: "Government Jobs vs Private Jobs in India 2026: Which is Really Better?",
        date: "20/06/2026, 18:28:30",
        readTime: "1 min read",
        category: "Job",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 9,
        title: "Beginner’s Guide to Full Stack Web Development: Roadmap & Career Path",
        date: "12/05/2026, 18:31:55",
        readTime: "1 min read",
        category: "Online Courses",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80"
    }
];

const categories = ["All Blogs", "Employers", "Internship", "Job", "News", "Online Courses", "Skills"];

const Blogs = () => {
    const [activeCategory, setActiveCategory] = useState("All Blogs");
    const navigate = useNavigate();

    const filteredBlogs = activeCategory === "All Blogs" 
        ? blogsData 
        : blogsData.filter(blog => blog.category === activeCategory);

    return (
        <div className="blogs-page-wrapper">
            <TopBar />
            <Navbar />
            
            <main className="blogs-main">
                {/* Header Section */}
                <div className="blogs-header-container">
                    <span className="blogs-badge">LATEST BLOGS</span>
                    <h1 className="blogs-main-title">
                        Insights & <span style={{ color: '#026bd6' }}>Guidance</span>
                    </h1>
                </div>

                {/* Categories Tabs */}
                <div className="blogs-categories-wrapper">
                    <div className="blogs-categories">
                        {categories.map((cat, index) => (
                            <button 
                                key={index} 
                                className={`blog-tab-btn ${activeCategory === cat ? 'active' : ''}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <div className="blogs-categories-divider"></div>
                </div>

                {/* Blogs Grid */}
                <div className="blogs-grid">
                    {filteredBlogs.length > 0 ? (
                        filteredBlogs.map((blog) => (
                            <div key={blog.id} className="blog-card" onClick={() => navigate(`/blog-detail/${blog.id}`, { state: { blog }})} style={{ cursor: 'pointer' }}>
                                <div className="blog-card-image-wrapper">
                                    <img src={blog.image} alt={blog.title} className="blog-card-image" />
                                </div>
                                <div className="blog-card-content">
                                    <h3 className="blog-card-title">{blog.title}</h3>
                                    <div className="blog-card-meta">
                                        <span className="blog-date">{blog.date} | {blog.readTime}</span>
                                    </div>
                                    <button className="blog-read-btn">
                                        <i className="fa fa-arrow-right"></i>
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{ padding: '4rem', textAlign: 'center', gridColumn: '1 / -1', color: 'var(--text-dim)' }}>
                            <h3>No blogs found in this category.</h3>
                        </div>
                    )}
                </div>
            </main>
            
            <Footer />
            
            <button type="button" className="child-avatar-float ai-child-logo" aria-label="AI child assistant" title="AI child assistant">
                <span className="ai-child-face" aria-hidden="true">🧒</span>
                <span className="ai-child-badge" aria-hidden="true">AI</span>
            </button>
        </div>
    );
};

export default Blogs;
