import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

const trendingCards = [
    {
        id: 1,
        title: "Search Nearby Jobs",
        subtitle: "Find companies offering jobs nearby",
        image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
        link: "/jobs"
    },
    {
        id: 2,
        title: "Job Industry News",
        subtitle: "Explore latest news for Job Seekers and Providers",
        image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80",
        link: "/blogs"
    },
    {
        id: 3,
        title: "Certification Courses",
        subtitle: "Learn in-demand skills and get certified",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
        link: "/technical"
    },
    {
        id: 4,
        title: "Resume Builder",
        subtitle: "Create ATS-friendly resumes in minutes",
        image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80",
        link: "/jobs"
    },
    {
        id: 5,
        title: "Interview Prep",
        subtitle: "Mock interviews and top industry questions",
        image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=800&q=80",
        link: "/aptitude"
    }
];

const TrendingSection = () => {
    const navigate = useNavigate();
    const scrollContainerRef = useRef(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    // Duplicate array multiple times to ensure seamless infinite scrolling
    const displayCards = [...trendingCards, ...trendingCards, ...trendingCards];

    useEffect(() => {
        let animationId;
        const container = scrollContainerRef.current;
        
        const scrollStep = () => {
            if (container && !isHovered) {
                container.scrollLeft += 1; // Speed of scroll
                
                // If we've scrolled past the first set of items, reset to the start
                if (container.scrollLeft >= container.scrollWidth / 3) {
                    container.scrollLeft = 0;
                }
            }
            animationId = requestAnimationFrame(scrollStep);
        };

        animationId = requestAnimationFrame(scrollStep);

        return () => cancelAnimationFrame(animationId);
    }, [isHovered]);

    const handleScroll = (direction) => {
        if (scrollContainerRef.current) {
            const scrollAmount = 400; // width to scroll
            if (direction === 'right') {
                scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            } else {
                scrollContainerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            }
        }
    };

    const updateScrollProgress = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            const maxScrollLeft = scrollWidth - clientWidth;
            if (maxScrollLeft > 0) {
                const progress = (scrollLeft / maxScrollLeft) * 100;
                setScrollProgress(progress);
            } else {
                setScrollProgress(0);
            }
        }
    };

    return (
        <section style={{ padding: '4rem 5%', background: '#f8fafc', overflow: 'hidden' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>
                    Trending Now: <span style={{ color: '#026bd6' }}>Freshers Jobs & Skill Courses</span>
                </h2>
                <p style={{ color: '#64748b', fontSize: '1rem', lineHeight: 1.6, maxWidth: '800px', margin: '0 auto' }}>
                    Unlock your potential with practical courses, job-ready skills, and freshers jobs that help you start your career. Browse the latest job vacancies and learn at your own pace to take the first step toward a brighter future.
                </p>
            </div>

            <div 
                style={{ position: 'relative' }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {/* Slider Container */}
                <div 
                    ref={scrollContainerRef}
                    onScroll={updateScrollProgress}
                    style={{ 
                        display: 'flex', 
                        gap: '2rem', 
                        marginBottom: '3rem', 
                        overflowX: 'hidden', // Hide scrollbar completely
                        scrollBehavior: 'smooth',
                        paddingBottom: '1rem', // Space for box shadow
                        WebkitOverflowScrolling: 'touch',
                        scrollbarWidth: 'none', // Hide scrollbar Firefox
                        msOverflowStyle: 'none'  // Hide scrollbar IE
                    }}
                >
                    {displayCards.map((card, index) => (
                        <div 
                            key={index}
                            className="trending-card"
                            onClick={() => navigate(card.link)}
                            style={{
                                flex: '0 0 350px', // Fixed width for slider items
                                position: 'relative',
                                height: '280px',
                                borderRadius: '16px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                                transition: 'transform 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            {/* Background Image with Gradient Overlay */}
                            <div style={{
                                position: 'absolute',
                                top: 0, left: 0, right: 0, bottom: 0,
                                backgroundImage: `linear-gradient(to right, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.4) 100%), url(${card.image})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                zIndex: 1
                            }}></div>

                            {/* Content */}
                            <div style={{ position: 'relative', zIndex: 2, padding: '2rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
                                <h3 style={{ color: 'white', fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem', maxWidth: '80%' }}>
                                    {card.title}
                                </h3>
                                <p style={{ color: '#e2e8f0', fontSize: '1rem', lineHeight: 1.5, maxWidth: '90%' }}>
                                    {card.subtitle}
                                </p>

                                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <span style={{ color: 'white', fontWeight: 600 }}>Explore Now</span>
                                    <div style={{ 
                                        width: '32px', height: '32px', 
                                        background: 'white', borderRadius: '50%', 
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: '#0f172a'
                                    }}>
                                        <i className="fa fa-arrow-right"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Custom Pagination/Scroll Bar */}
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}>
                    <button 
                        onClick={() => handleScroll('left')}
                        style={{ background: 'white', border: 'none', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', color: '#0f172a' }}
                    >
                        <i className="fa fa-chevron-left"></i>
                    </button>
                    
                    <div style={{ width: '150px', height: '6px', background: '#e2e8f0', borderRadius: '10px', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ 
                            position: 'absolute', 
                            top: 0, left: 0, height: '100%', 
                            width: '30%',
                            left: `${scrollProgress * 0.7}%`, // Move the bar along the track
                            background: '#0f172a', 
                            borderRadius: '10px',
                            transition: 'left 0.1s ease-out'
                        }}></div>
                    </div>

                    <button 
                        onClick={() => handleScroll('right')}
                        style={{ background: 'white', border: 'none', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', color: '#0f172a' }}
                    >
                        <i className="fa fa-chevron-right"></i>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default TrendingSection;
