import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import '../index.css';

const relatedBlogs = [
    {
        id: 3,
        title: "Remote Internships in India 2026: Pros, Cons & How to Find Legitimate Opportunities",
        date: "26/06/2026",
        readTime: "3 min read",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        title: "How to Turn Your Internship Into a Full-Time Job Offer: 7 Proven Strategies",
        date: "25/06/2026",
        readTime: "3 min read",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        title: "Paid vs Unpaid Internship: What’s Really Worth Your Time in 2026?",
        date: "06/06/2026",
        readTime: "3 min read",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80"
    }
];

const BlogDetails = () => {
    const location = useLocation();
    const navigate = useNavigate();
    
    // If we want to use the state from the clicked blog card:
    const blogData = location.state?.blog || {
        title: "Technical Skills for a Resume in 2026",
        date: "26/06/2026",
        readTime: "3 min read"
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <div className="blog-detail-wrapper">
            <TopBar />
            <Navbar />
            
            <main className="blog-detail-main">
                {/* Hero Banner Section */}
                <div className="blog-hero-banner" style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=80')`,
                }}>
                    <div className="blog-hero-overlay">
                        <div className="blog-hero-content">
                            <h1 className="blog-hero-title">TECHNICAL SKILLS FOR A RESUME IN 2026</h1>
                        </div>
                    </div>
                </div>

                <div className="blog-content-container">
                    <div className="blog-post-header">
                        <h1 className="blog-post-title">{blogData.title}</h1>
                        <div className="blog-post-meta">
                            <span>{blogData.date}</span>
                            <span className="meta-divider">|</span>
                            <span>{blogData.readTime}</span>
                        </div>
                    </div>

                    <div className="blog-article-content">
                        <p>The job market of 2026 is drastically different from what it used to be a couple of years back. Employers today look beyond just degrees and previous designations when they look for potential employees. With the help of artificial intelligence, automation, and technology entering industries everywhere, the need for technical expertise on your resume is necessary.</p>
                        <p>Many organizations make use of automated software systems to filter resumes based on relevant skills alone.</p>
                        <p>What this implies is that your CV should make the skills sought after by employers very obvious; otherwise, your application might not get past the first round.</p>
                        <p>In today’s blog post, we will discuss the most important technical skills for the year 2026 and how you can use your skills to increase your chances of landing a good job.</p>

                        <h2>The Importance of Technical Skills in 2026</h2>
                        <p>Due to the rapid development of technology, there have been major transformations in the way work is done across organizations. This trend means that organizations now favor employees who can quickly adapt to new technologies. Practical skills are often valued more than just academic credentials, while remote and hybrid jobs demand strong digital confidence. Additionally, resume screening systems frequently filter candidates based on their skills.</p>
                        <p>In simple terms, your skills are now your strongest currency in the job market. Platforms like Jobcliff support this shift by providing technical skill development and training opportunities, helping students and job seekers stay competitive and better prepared for modern workplace demands.</p>

                        <h2>Top Technical Skills Employers Look for in 2026</h2>
                        <p>Let’s look at the most valuable skills that can make your resume stand out.</p>

                        <h3>1. Artificial Intelligence Awareness</h3>
                        <p>You don’t need to be an AI engineer, but understanding how AI tools work is becoming very important. Many companies use AI for writing, customer service, design, and data tasks.</p>
                        <p><strong>Employers value candidates who:</strong></p>
                        <ul>
                            <li>Can use AI tools to save time</li>
                            <li>Understand how to apply AI in daily work</li>
                            <li>Can adapt to AI-powered workflows</li>
                        </ul>
                        <p>Even basic familiarity with AI tools can give you an advantage.</p>

                        <h3>2. Data Handling and Basic Analysis</h3>
                        <p>Data is now at the center of every business decision. Companies want employees who can understand simple data and use it to make better choices.</p>
                        <p><strong>Important abilities include:</strong></p>
                        <ul>
                            <li>Working with spreadsheets</li>
                            <li>Understanding charts and reports</li>
                            <li>Finding patterns in simple data</li>
                        </ul>
                        <p>You don’t need to be a data scientist just being comfortable with data is enough to stand out.</p>

                        <h3>3. Cloud and Online Tools Knowledge</h3>
                        <p>Most companies now store and manage information online. That means cloud-based tools are widely used in everyday work.</p>
                        <p><strong>Employers look for candidates who:</strong></p>
                        <ul>
                            <li>Know how to use online storage systems</li>
                            <li>Can collaborate using digital platforms</li>
                            <li>Understand basic online work environments</li>
                        </ul>
                        <p>This skill is especially important for remote jobs.</p>

                        <h3>4. Cyber Awareness and Digital Safety</h3>
                        <p>As more work moves online, protecting information has become very important. Employers prefer candidates who understand safe digital practices.</p>
                        <p><strong>This includes:</strong></p>
                        <ul>
                            <li>Recognizing suspicious emails or links</li>
                            <li>Password protection & security of private information</li>
                            <li>Being a responsible user online</li>
                        </ul>
                        <p>One does not have to be a cyber security expert, but one should at least be careful.</p>

                        <h3>5. Basic Coding (Optional but Useful)</h3>
                        <p>Coding will not be needed for all positions, but an understanding of how technologies work will be an advantage.</p>
                        <p><strong>The programming languages that can be useful for the beginner are:</strong></p>
                        <ul>
                            <li>Python</li>
                            <li>JavaScript</li>
                        </ul>
                        <p>Even learning the basics can help you understand systems better and improve problem-solving skills.</p>

                        <h3>6. Automation and Productivity Tools</h3>
                        <p>Companies love employees who can save time and improve efficiency. That’s where automation tools come in.</p>
                        <p><strong>Employers appreciate people who can:</strong></p>
                        <ul>
                            <li>Use software to automate redundant tasks</li>
                            <li>Effective workflow management</li>
                            <li>Increase productivity through the use of digital technology</li>
                        </ul>
                        <p>The importance of this skill is growing in all industries.</p>

                        <h3>7. Digital Marketing and Online Presence Skills</h3>
                        <p>Every company operates digitally today. This is true even for jobs that don't involve marketing.</p>
                        <p><strong>Key areas include:</strong></p>
                        <ul>
                            <li>Understanding how websites attract visitors</li>
                            <li>Basic knowledge of social media platforms</li>
                            <li>Knowing how online content reaches audiences</li>
                        </ul>
                        <p>This helps you understand how businesses grow in the digital world.</p>

                        <h3>8. Design and User Experience Awareness</h3>
                        <p>You don’t need to be a designer, but understanding what makes digital products easy to use is a plus.</p>
                        <p><strong>Employers value candidates who:</strong></p>
                        <ul>
                            <li>Think from a user’s perspective</li>
                            <li>Understand simple design principles</li>
                            <li>Be able to navigate applications or websites with ease</li>
                        </ul>
                        <p>This ability is necessary in virtually any job you might do.</p>

                        <h2>Emerging Skills You May Want to Learn in 2026</h2>
                        <p>There are skills that have become more relevant each year. They are not necessarily necessary right now, but will be important in the future:</p>
                        <ul>
                            <li>AI Tool Management</li>
                            <li>Familiarity with digital money and blockchain technology</li>
                            <li>How devices communicate and interact with each other</li>
                            <li>Automation Technologies</li>
                        </ul>
                        <p>It pays off to stay up-to-date with these new developments.</p>

                        <h2>Ways to Highlight Technical Skills on Your Resume</h2>
                        <p>It is not enough to know your skills you should present them well. Here’s how to do it effectively:</p>
                        <ol>
                            <li><strong>Create a Clear Skills Section:</strong> List your technical skills in a simple, easy-to-read section on your resume.</li>
                            <li><strong>Match Skills with Job Requirements:</strong> Adjust your resume for each job. Highlight the skills that match the job description.</li>
                            <li><strong>Show Real Examples:</strong> Instead of just listing skills, mention how you used them: "Used Excel to organize monthly sales data" or "Managed online collaboration tools for team projects"</li>
                            <li><strong>Keep It Honest:</strong> Only include skills you are comfortable using. Employers often test them during interviews.</li>
                        </ol>

                        <h2>Common Mistakes to Avoid</h2>
                        <p>Many candidates make simple mistakes that reduce their chances of getting selected:</p>
                        <ul>
                            <li>Listing too many unrelated skills</li>
                            <li>Adding outdated tools or technologies</li>
                            <li>Exaggerating skill levels</li>
                            <li>Not giving real examples of usage</li>
                        </ul>
                        <p>A clean and honest resume always performs better.</p>

                        <h2>How to Learn These Skills in 2026</h2>
                        <p>The good news is that learning technical skills has never been easier. You don’t need expensive degrees or training programs. You can learn through:</p>
                        <ul>
                            <li>Online courses and certifications</li>
                            <li>Free video tutorials</li>
                            <li>Practice projects</li>
                            <li>Internship experiences</li>
                            <li>AI-powered learning tools</li>
                        </ul>
                        <p>The key is consistency. Even learning a little every day can make a big difference over time.</p>

                        <h2>Conclusion</h2>
                        <p>In 2026, technical skills are no longer optional they are essential for career growth. Whether you are a student, fresher, or working professional, upgrading your skills can open new opportunities for you.</p>
                        <p>Employers are looking for people who can adapt, learn quickly, and use modern tools effectively. The good news is that anyone can build these skills with the right mindset and effort.</p>
                        <p>Start small, stay consistent, and keep improving. Platforms like JobCliff can guide you in discovering the right career paths, building in-demand skills, and staying aligned with what employers are truly looking for. Your resume will not just list your skills it will tell a story of growth and readiness for the future job market.</p>
                    </div>

                    {/* FAQ Section */}
                    <div className="blog-faq-section">
                        <h2>FAQ</h2>
                        
                        <div className="faq-item">
                            <h4>1. What skills are employers looking for in 2026?</h4>
                            <p>Employers in 2026 look for AI knowledge, data handling, automation tools, cloud platforms, cybersecurity awareness, and digital collaboration skills. Adaptability and willingness to learn new technologies are also highly valued.</p>
                        </div>
                        <div className="faq-item">
                            <h4>2. What technical skills impress employers the most?</h4>
                            <p>Skills that impress employers include AI tool usage, data analysis, automation, basic programming, and cloud computing. Practical knowledge combined with problem-solving ability makes candidates stand out in competitive job markets.</p>
                        </div>
                        <div className="faq-item">
                            <h4>3. How can I improve my technical skills quickly?</h4>
                            <p>You can improve technical skills by taking online courses, practicing real projects, using free tools, and learning consistently. Hands-on experience is the fastest way to build confidence and job-ready abilities.</p>
                        </div>
                        <div className="faq-item">
                            <h4>4. What digital skills should I include in my resume?</h4>
                            <p>Include skills like Microsoft Excel, data analysis, online collaboration tools, AI tools, digital communication platforms, and basic cybersecurity awareness. These are widely used across industries in 2026.</p>
                        </div>
                        <div className="faq-item">
                            <h4>5. How do technical skills help in career growth?</h4>
                            <p>Technical skills increase job opportunities, improve productivity, and help you adapt to new roles. They make your resume stronger and position you as a valuable candidate in a fast-changing job market.</p>
                        </div>
                    </div>
                </div>

                {/* Related Blogs */}
                <div className="related-blogs-section">
                    <div className="related-blogs-header">
                        <h2>Related Blogs</h2>
                        <span className="related-badge">Insights & Guidance</span>
                        <button className="view-all-btn" onClick={() => navigate('/blogs')}>View All</button>
                    </div>

                    <div className="related-blogs-grid">
                        {relatedBlogs.map((blog) => (
                            <div key={blog.id} className="related-blog-card" onClick={() => navigate(`/blog-detail/${blog.id}`, { state: { blog }})}>
                                <div className="related-blog-img-wrapper">
                                    <img src={blog.image} alt={blog.title} />
                                </div>
                                <div className="related-blog-content">
                                    <h3>{blog.title}</h3>
                                    <span>{blog.date} | {blog.readTime}</span>
                                </div>
                            </div>
                        ))}
                    </div>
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

export default BlogDetails;
