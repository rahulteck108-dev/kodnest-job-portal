import React, { useRef, useEffect, useState } from 'react';

const testimonials = [
    { 
        name: 'Anjali Kadam', 
        initial: 'A', 
        color: '#e0f2fe',
        textColor: '#0284c7',
        text: "Kodnest Job Portal's courses helped me build the practical skills I needed as a fresher. The content was easy to understand and directly useful for real job roles, which boosted my confidence during interviews." 
    },
    { 
        name: 'Komal Patil', 
        initial: 'K', 
        color: '#e0f2fe',
        textColor: '#0284c7',
        text: "The courses offered by Kodnest Job Portal are very career-oriented. They helped me understand industry requirements better and prepared me for job interviews with real-world knowledge." 
    },
    { 
        name: 'Pooja Das', 
        initial: 'P', 
        color: '#e0f2fe',
        textColor: '#0284c7',
        text: "Kodnest Job Portal acted as a launchpad for my career. The courses improved my skills while the job opportunities helped me land my first role. It's truly helpful for beginners." 
    },
    { 
        name: 'Rahul Sharma', 
        initial: 'R', 
        color: '#fef3c7',
        textColor: '#d97706',
        text: "I highly recommend Kodnest Job Portal for anyone looking to upskill and find great job opportunities. The platform is intuitive and the content is top-notch." 
    },
    { 
        name: 'Neha Gupta', 
        initial: 'N', 
        color: '#dcfce7',
        textColor: '#16a34a',
        text: "Getting my first job seemed impossible until I found Kodnest Job Portal. The resume builder and placement stories motivated me to keep pushing." 
    }
];

const TestimonialSection = () => {
    const scrollContainerRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    // Duplicate array multiple times to ensure seamless infinite scrolling
    const displayTestimonials = [...testimonials, ...testimonials, ...testimonials];

    useEffect(() => {
        let animationId;
        const container = scrollContainerRef.current;
        
        const scrollStep = () => {
            if (container && !isHovered) {
                container.scrollLeft += 1; // Speed of scroll
                
                // If we've scrolled past the first set of items, reset to the start
                // Since we duplicated 3 times, resetting at 1/3 is seamless
                if (container.scrollLeft >= container.scrollWidth / 3) {
                    container.scrollLeft = 0;
                }
            }
            animationId = requestAnimationFrame(scrollStep);
        };

        animationId = requestAnimationFrame(scrollStep);

        return () => cancelAnimationFrame(animationId);
    }, [isHovered]);

    // Keep manual scroll ability for the buttons
    const handleScroll = (direction) => {
        if (scrollContainerRef.current) {
            const scrollAmount = 400; // width of one card + gap
            if (direction === 'right') {
                scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            } else {
                scrollContainerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            }
        }
    };

    return (
        <section style={{ padding: '5rem 5%', background: 'white', position: 'relative' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', marginBottom: '3rem' }}>
                Read placement stories
            </h2>

            <div 
                style={{ position: 'relative' }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {/* Left Button */}
                <button 
                    onClick={() => handleScroll('left')}
                    style={{
                        position: 'absolute', left: '-20px', top: '50%', transform: 'translateY(-50%)',
                        background: '#026bd6', color: 'white', width: '40px', height: '40px',
                        borderRadius: '50%', border: 'none', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', cursor: 'pointer', zIndex: 10, boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                    }}
                >
                    <i className="fa fa-chevron-left"></i>
                </button>

                {/* Slider Container */}
                <div 
                    ref={scrollContainerRef}
                    style={{ 
                        display: 'flex', gap: '2rem', overflowX: 'hidden', // Changed from auto to hidden
                        paddingBottom: '1rem',
                        scrollbarWidth: 'none', msOverflowStyle: 'none',
                        WebkitOverflowScrolling: 'touch'
                    }}
                >
                    {displayTestimonials.map((test, index) => (
                        <div 
                            key={index}
                            style={{
                                flex: '0 0 350px',
                                background: 'white',
                                borderRadius: '16px',
                                padding: '2rem',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
                                border: '1px solid #f1f5f9',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                height: '250px'
                            }}
                        >
                            <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                                {test.text}
                            </p>
                            
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1.5rem' }}>
                                <div style={{
                                    width: '40px', height: '40px', borderRadius: '50%',
                                    background: test.color, color: test.textColor,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontWeight: 700, fontSize: '1.2rem'
                                }}>
                                    {test.initial}
                                </div>
                                <span style={{ fontWeight: 600, color: '#0f172a' }}>{test.name}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right Button */}
                <button 
                    onClick={() => handleScroll('right')}
                    style={{
                        position: 'absolute', right: '-20px', top: '50%', transform: 'translateY(-50%)',
                        background: '#026bd6', color: 'white', width: '40px', height: '40px',
                        borderRadius: '50%', border: 'none', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', cursor: 'pointer', zIndex: 10, boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                    }}
                >
                    <i className="fa fa-chevron-right"></i>
                </button>
            </div>
        </section>
    );
};

export default TestimonialSection;
