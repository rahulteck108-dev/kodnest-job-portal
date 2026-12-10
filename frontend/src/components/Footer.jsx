import React from 'react';
import { Link } from 'react-router-dom';
import '../index.css';

const Footer = () => {
    return (
        <footer className="footer-container">
            <div className="footer-content">
                {/* Top Section */}
                <div className="footer-top">
                    <div className="footer-brand">
                        <div className="logo" style={{ marginBottom: '0.5rem', fontSize: '1.8rem' }}>
                            Kodnest Job Portal<span>.</span>
                        </div>
                        <p className="brand-tagline">A Not for Profit Initiative</p>
                    </div>
                    
                    <div className="footer-links-group">
                        <div className="footer-col">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="#">About Us</Link></li>
                                <li><Link to="/">Jobs</Link></li>
                                <li><Link to="#">Companies</Link></li>
                                <li><Link to="#">Blogs</Link></li>
                            </ul>
                        </div>
                        <div className="footer-col" style={{ paddingTop: '2.5rem' }}>
                            <ul>
                                <li><Link to="/compiler">Compiler</Link></li>
                                <li><Link to="/dsa">DSA Sheet</Link></li>
                                <li><Link to="/hr">HR Prep</Link></li>
                                <li><Link to="/technical">Technical Core</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="footer-contact">
                        <h4>Reach Out</h4>
                        <p><i className="fa fa-phone"></i> +91 98765 43210</p>
                        <p><i className="fa fa-envelope"></i> info@kodnestjobportal.com</p>
                        <p style={{ marginTop: '0.5rem', lineHeight: '1.5' }}>
                            Kodnest Job Portal<br/>
                            Tech Park, Block B, Floor 4,<br/>
                            Electronic City, Bangalore,<br/>
                            Karnataka - 560100
                        </p>
                    </div>
                </div>

                <div className="footer-divider"></div>

                {/* Middle Section */}
                <div className="footer-middle">
                    <div className="footer-col">
                        <h4>In-demand Careers</h4>
                        <ul>
                            <li><Link to="#">Data Scientist</Link></li>
                            <li><Link to="#">Full Stack Developer</Link></li>
                            <li><Link to="#">Web Developer</Link></li>
                            <li><Link to="#">Cloud Engineer</Link></li>
                            <li><Link to="#">Project Manager</Link></li>
                            <li><Link to="#">Game Developer</Link></li>
                            <li><Link to="/" className="view-all">View all Jobs</Link></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Job By Places</h4>
                        <ul>
                            <li><Link to="#">Jobs in Delhi</Link></li>
                            <li><Link to="#">Jobs in Mumbai</Link></li>
                            <li><Link to="#">Jobs in Bangalore</Link></li>
                            <li><Link to="#">Jobs in Pune</Link></li>
                            <li><Link to="#">Jobs in Kolkata</Link></li>
                            <li><Link to="#">Jobs in Hyderabad</Link></li>
                            <li><Link to="/" className="view-all">View all Jobs</Link></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Jobs by Stream</h4>
                        <ul>
                            <li><Link to="#">Frontend Jobs</Link></li>
                            <li><Link to="#">Backend Jobs</Link></li>
                            <li><Link to="#">DevOps Jobs</Link></li>
                            <li><Link to="#">QA Jobs</Link></li>
                            <li><Link to="#">Sales Jobs</Link></li>
                            <li><Link to="#">Digital Marketing Jobs</Link></li>
                            <li><Link to="/" className="view-all">View all Jobs</Link></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Placement Guarantee Courses</h4>
                        <ul>
                            <li><Link to="/dsa" className="view-all">View all Courses</Link></li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="footer-bottom">
                <div className="footer-legal">
                    <Link to="#">Terms</Link>
                    <Link to="#">Privacy</Link>
                    <Link to="#">Cookies</Link>
                    <Link to="#">Legal</Link>
                    <Link to="#">Refund Policy</Link>
                </div>
                <div className="footer-copyright">
                    © 2026 Copyright. All Rights Reserved. Designed & Developed by Kodnest Job Portal
                </div>
                <div className="footer-social">
                    <a href="#" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
                    <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
                    <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                    <a href="#" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
                </div>
            </div>

            {/* Dummy Child Profile Button */}
            <button type="button" className="child-avatar-float ai-child-logo" aria-label="AI child assistant" title="AI child assistant">
                <span className="ai-child-face" aria-hidden="true">🧒</span>
                <span className="ai-child-badge" aria-hidden="true">AI</span>
            </button>
        </footer>
    );
};

export default Footer;
