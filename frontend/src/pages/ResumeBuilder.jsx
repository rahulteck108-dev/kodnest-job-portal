import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';

const ResumeBuilder = () => {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const totalSteps = 5;

    // --- State for all form fields ---
    const [personalInfo, setPersonalInfo] = useState({
        fullName: '', title: '', email: '', phone: '', location: '',
        linkedin: '', github: '', portfolio: '', objective: ''
    });

    const [education, setEducation] = useState([
        { degree: '', institute: '', startYear: '', endYear: '', cgpa: '' }
    ]);

    const [experience, setExperience] = useState([
        { company: '', role: '', duration: '', description: '' }
    ]);

    const [skills, setSkills] = useState([
        { category: 'Technical Skills', items: '' }
    ]);

    const [projects, setProjects] = useState([
        { title: '', description: '', techStack: '', githubLink: '' }
    ]);

    // --- Navigation Helpers ---
    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    // --- Handlers for Dynamic Lists ---
    const handleAddEducation = () => setEducation([...education, { degree: '', institute: '', startYear: '', endYear: '', cgpa: '' }]);
    const handleUpdateEducation = (index, field, value) => {
        const newEdu = [...education];
        newEdu[index][field] = value;
        setEducation(newEdu);
    };
    const handleRemoveEducation = (index) => setEducation(education.filter((_, i) => i !== index));

    const handleAddExperience = () => setExperience([...experience, { company: '', role: '', duration: '', description: '' }]);
    const handleUpdateExperience = (index, field, value) => {
        const newExp = [...experience];
        newExp[index][field] = value;
        setExperience(newExp);
    };
    const handleRemoveExperience = (index) => setExperience(experience.filter((_, i) => i !== index));

    const handleAddSkill = () => setSkills([...skills, { category: '', items: '' }]);
    const handleUpdateSkill = (index, field, value) => {
        const newSkills = [...skills];
        newSkills[index][field] = value;
        setSkills(newSkills);
    };
    const handleRemoveSkill = (index) => setSkills(skills.filter((_, i) => i !== index));

    const handleAddProject = () => setProjects([...projects, { title: '', description: '', techStack: '', githubLink: '' }]);
    const handleUpdateProject = (index, field, value) => {
        const newProj = [...projects];
        newProj[index][field] = value;
        setProjects(newProj);
    };
    const handleRemoveProject = (index) => setProjects(projects.filter((_, i) => i !== index));

    // --- Rendering Steps ---
    const renderStepIndicators = () => (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', margin: '2rem 0' }}>
            {[1, 2, 3, 4, 5].map(step => (
                <div key={step} style={{ 
                    width: '40px', height: '40px', borderRadius: '50%', 
                    background: currentStep >= step ? '#026bd6' : '#e2e8f0', 
                    color: currentStep >= step ? 'white' : '#64748b',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: '1.2rem', transition: 'all 0.3s'
                }}>
                    {step}
                </div>
            ))}
        </div>
    );

    const inputStyle = { width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '1rem' };
    const labelStyle = { display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#334155', fontSize: '0.9rem', textTransform: 'uppercase' };
    const formGroupStyle = { marginBottom: '1.5rem' };

    return (
        <div style={{ background: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <TopBar />
            <Navbar />
            
            <main style={{ flex: 1, padding: '3rem 5%' }}>
                <h1 style={{ textAlign: 'center', fontSize: '2.5rem', fontWeight: 800, color: '#0f172a' }}>Resume Builder</h1>
                
                {renderStepIndicators()}

                <div style={{ maxWidth: '800px', margin: '0 auto', background: 'white', borderRadius: '16px', padding: '3rem', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
                    
                    {/* STEP 1: PERSONAL INFORMATION */}
                    {currentStep === 1 && (
                        <div className="step-content animation-fade-in">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                                <div style={{ background: '#0f172a', color: 'white', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}><i className="fa fa-user"></i></div>
                                <div>
                                    <h2 style={{ fontSize: '1.5rem', color: '#0f172a', margin: 0 }}>Personal Information</h2>
                                    <p style={{ color: '#64748b', margin: 0 }}>Tell us about yourself and how employers can reach you</p>
                                </div>
                            </div>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div style={formGroupStyle}>
                                    <label style={labelStyle}>Full Name</label>
                                    <input type="text" style={inputStyle} placeholder="e.g. John Doe" value={personalInfo.fullName} onChange={e => setPersonalInfo({...personalInfo, fullName: e.target.value})} />
                                </div>
                                <div style={formGroupStyle}>
                                    <label style={labelStyle}>Professional Title</label>
                                    <input type="text" style={inputStyle} placeholder="e.g. Full-Stack Developer" value={personalInfo.title} onChange={e => setPersonalInfo({...personalInfo, title: e.target.value})} />
                                </div>
                                <div style={formGroupStyle}>
                                    <label style={labelStyle}>Email</label>
                                    <input type="email" style={inputStyle} placeholder="you@example.com" value={personalInfo.email} onChange={e => setPersonalInfo({...personalInfo, email: e.target.value})} />
                                </div>
                                <div style={formGroupStyle}>
                                    <label style={labelStyle}>Phone Number</label>
                                    <input type="tel" style={inputStyle} placeholder="+1 (555) 000-0000" value={personalInfo.phone} onChange={e => setPersonalInfo({...personalInfo, phone: e.target.value})} />
                                </div>
                                <div style={{ ...formGroupStyle, gridColumn: '1 / -1' }}>
                                    <label style={labelStyle}>Location</label>
                                    <input type="text" style={inputStyle} placeholder="City, State / Country" value={personalInfo.location} onChange={e => setPersonalInfo({...personalInfo, location: e.target.value})} />
                                </div>
                            </div>

                            <h3 style={{ fontSize: '1.2rem', marginTop: '1.5rem', marginBottom: '1rem', color: '#0f172a' }}>Online Profiles</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
                                <div style={formGroupStyle}><label style={labelStyle}>LinkedIn URL</label><input type="text" style={inputStyle} placeholder="linkedin.com/in/..." value={personalInfo.linkedin} onChange={e => setPersonalInfo({...personalInfo, linkedin: e.target.value})} /></div>
                                <div style={formGroupStyle}><label style={labelStyle}>GitHub URL</label><input type="text" style={inputStyle} placeholder="github.com/..." value={personalInfo.github} onChange={e => setPersonalInfo({...personalInfo, github: e.target.value})} /></div>
                                <div style={formGroupStyle}><label style={labelStyle}>Portfolio URL</label><input type="text" style={inputStyle} placeholder="yourwebsite.com" value={personalInfo.portfolio} onChange={e => setPersonalInfo({...personalInfo, portfolio: e.target.value})} /></div>
                            </div>

                            <div style={{ ...formGroupStyle, marginTop: '1rem' }}>
                                <label style={labelStyle}>Career Objective</label>
                                <textarea style={{...inputStyle, height: '120px', resize: 'vertical'}} placeholder="A brief summary of your professional goals..." value={personalInfo.objective} onChange={e => setPersonalInfo({...personalInfo, objective: e.target.value})}></textarea>
                            </div>
                        </div>
                    )}

                    {/* STEP 2: EDUCATION */}
                    {currentStep === 2 && (
                        <div className="step-content animation-fade-in">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                                <div style={{ background: '#0f172a', color: 'white', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}><i className="fa fa-graduation-cap"></i></div>
                                <div>
                                    <h2 style={{ fontSize: '1.5rem', color: '#0f172a', margin: 0 }}>Education</h2>
                                    <p style={{ color: '#64748b', margin: 0 }}>Add your educational qualifications</p>
                                </div>
                            </div>

                            {education.map((edu, index) => (
                                <div key={index} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '2rem', marginBottom: '1.5rem', position: 'relative' }}>
                                    <div style={{ position: 'absolute', top: '-12px', left: '20px', background: '#e0f2fe', color: '#0284c7', padding: '4px 12px', borderRadius: '20px', fontWeight: 700, fontSize: '0.8rem' }}>#{index + 1}</div>
                                    {index > 0 && <button onClick={() => handleRemoveEducation(index)} style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '1.2rem' }}><i className="fa fa-trash"></i></button>}
                                    
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                        <div style={{ ...formGroupStyle, gridColumn: '1 / -1' }}><label style={labelStyle}>Degree</label><input type="text" style={inputStyle} placeholder="e.g. Bachelor of Technology" value={edu.degree} onChange={e => handleUpdateEducation(index, 'degree', e.target.value)} /></div>
                                        <div style={{ ...formGroupStyle, gridColumn: '1 / -1' }}><label style={labelStyle}>Institute</label><input type="text" style={inputStyle} placeholder="e.g. Indian Institute of Technology" value={edu.institute} onChange={e => handleUpdateEducation(index, 'institute', e.target.value)} /></div>
                                        <div style={formGroupStyle}><label style={labelStyle}>Start Year</label><input type="text" style={inputStyle} placeholder="e.g. 2019" value={edu.startYear} onChange={e => handleUpdateEducation(index, 'startYear', e.target.value)} /></div>
                                        <div style={formGroupStyle}><label style={labelStyle}>End Year</label><input type="text" style={inputStyle} placeholder="e.g. 2023" value={edu.endYear} onChange={e => handleUpdateEducation(index, 'endYear', e.target.value)} /></div>
                                        <div style={formGroupStyle}><label style={labelStyle}>CGPA / Percentage</label><input type="text" style={inputStyle} placeholder="e.g. 8.5" value={edu.cgpa} onChange={e => handleUpdateEducation(index, 'cgpa', e.target.value)} /></div>
                                    </div>
                                </div>
                            ))}
                            
                            <button onClick={handleAddEducation} style={{ width: '100%', padding: '1rem', background: 'transparent', border: '2px dashed #cbd5e1', color: '#64748b', borderRadius: '12px', fontWeight: 600, cursor: 'pointer' }}>+ Add Education</button>
                        </div>
                    )}

                    {/* STEP 3: EXPERIENCE */}
                    {currentStep === 3 && (
                        <div className="step-content animation-fade-in">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                                <div style={{ background: '#0f172a', color: 'white', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}><i className="fa fa-briefcase"></i></div>
                                <div>
                                    <h2 style={{ fontSize: '1.5rem', color: '#0f172a', margin: 0 }}>Experience & Certifications</h2>
                                    <p style={{ color: '#64748b', margin: 0 }}>Showcase your professional journey and credentials</p>
                                </div>
                            </div>

                            <h3 style={{ color: '#0f172a', marginBottom: '1rem', fontSize: '1.2rem' }}>Experience / Internship</h3>
                            {experience.map((exp, index) => (
                                <div key={index} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '2rem', marginBottom: '1.5rem', position: 'relative' }}>
                                    <div style={{ position: 'absolute', top: '-12px', left: '20px', background: '#e0f2fe', color: '#0284c7', padding: '4px 12px', borderRadius: '20px', fontWeight: 700, fontSize: '0.8rem' }}>#{index + 1}</div>
                                    {index > 0 && <button onClick={() => handleRemoveExperience(index)} style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '1.2rem' }}><i className="fa fa-trash"></i></button>}
                                    
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                        <div style={formGroupStyle}><label style={labelStyle}>Company Name</label><input type="text" style={inputStyle} placeholder="e.g. Google, Infosys" value={exp.company} onChange={e => handleUpdateExperience(index, 'company', e.target.value)} /></div>
                                        <div style={formGroupStyle}><label style={labelStyle}>Role / Position</label><input type="text" style={inputStyle} placeholder="e.g. Software Engineer Intern" value={exp.role} onChange={e => handleUpdateExperience(index, 'role', e.target.value)} /></div>
                                        <div style={{ ...formGroupStyle, gridColumn: '1 / -1' }}><label style={labelStyle}>Duration</label><input type="text" style={inputStyle} placeholder="e.g. Jan 2024 - Jun 2024" value={exp.duration} onChange={e => handleUpdateExperience(index, 'duration', e.target.value)} /></div>
                                        <div style={{ ...formGroupStyle, gridColumn: '1 / -1' }}>
                                            <label style={labelStyle}>Description</label>
                                            <textarea style={{...inputStyle, height: '100px'}} placeholder="Describe your responsibilities and achievements..." value={exp.description} onChange={e => handleUpdateExperience(index, 'description', e.target.value)}></textarea>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <button onClick={handleAddExperience} style={{ width: '100%', padding: '1rem', background: 'transparent', border: '2px dashed #cbd5e1', color: '#64748b', borderRadius: '12px', fontWeight: 600, cursor: 'pointer' }}>+ Add Experience</button>
                        </div>
                    )}

                    {/* STEP 4: SKILLS & PROJECTS */}
                    {currentStep === 4 && (
                        <div className="step-content animation-fade-in">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                                <div style={{ background: '#0f172a', color: 'white', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}><i className="fa fa-code"></i></div>
                                <div>
                                    <h2 style={{ fontSize: '1.5rem', color: '#0f172a', margin: 0 }}>Skills & Projects</h2>
                                    <p style={{ color: '#64748b', margin: 0 }}>Highlight your technical abilities and showcase your best work</p>
                                </div>
                            </div>

                            <h3 style={{ color: '#0f172a', marginBottom: '0.5rem', fontSize: '1.2rem' }}>Skills</h3>
                            <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Group your skills by category (e.g. Languages, Frameworks)</p>
                            
                            {skills.map((skill, index) => (
                                <div key={index} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'flex-start' }}>
                                    <div style={{ flex: '1 1 30%' }}><input type="text" style={inputStyle} placeholder="Category (e.g. Languages)" value={skill.category} onChange={e => handleUpdateSkill(index, 'category', e.target.value)} /></div>
                                    <div style={{ flex: '1 1 60%' }}><input type="text" style={inputStyle} placeholder="Comma separated skills (e.g. Java, Python, C++)" value={skill.items} onChange={e => handleUpdateSkill(index, 'items', e.target.value)} /></div>
                                    {index > 0 && <button onClick={() => handleRemoveSkill(index)} style={{ padding: '0.8rem', background: '#fee2e2', border: 'none', color: '#ef4444', borderRadius: '8px', cursor: 'pointer' }}><i className="fa fa-trash"></i></button>}
                                </div>
                            ))}
                            <button onClick={handleAddSkill} style={{ width: '100%', padding: '1rem', background: 'transparent', border: '2px dashed #cbd5e1', color: '#64748b', borderRadius: '12px', fontWeight: 600, cursor: 'pointer', marginBottom: '3rem' }}>+ Add Skill Category</button>

                            <h3 style={{ color: '#0f172a', marginBottom: '1rem', fontSize: '1.2rem', borderTop: '1px solid #e2e8f0', paddingTop: '2rem' }}>Projects</h3>
                            {projects.map((proj, index) => (
                                <div key={index} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '2rem', marginBottom: '1.5rem', position: 'relative' }}>
                                    <div style={{ position: 'absolute', top: '-12px', left: '20px', background: '#e0f2fe', color: '#0284c7', padding: '4px 12px', borderRadius: '20px', fontWeight: 700, fontSize: '0.8rem' }}>#{index + 1}</div>
                                    {index > 0 && <button onClick={() => handleRemoveProject(index)} style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '1.2rem' }}><i className="fa fa-trash"></i></button>}
                                    
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                        <div style={{ ...formGroupStyle, gridColumn: '1 / -1' }}><label style={labelStyle}>Project Title</label><input type="text" style={inputStyle} placeholder="Project Title" value={proj.title} onChange={e => handleUpdateProject(index, 'title', e.target.value)} /></div>
                                        <div style={{ ...formGroupStyle, gridColumn: '1 / -1' }}><label style={labelStyle}>Description</label><textarea style={{...inputStyle, height: '80px'}} placeholder="Project Description" value={proj.description} onChange={e => handleUpdateProject(index, 'description', e.target.value)}></textarea></div>
                                        <div style={formGroupStyle}><label style={labelStyle}>Tech Stack</label><input type="text" style={inputStyle} placeholder="Tech Stack" value={proj.techStack} onChange={e => handleUpdateProject(index, 'techStack', e.target.value)} /></div>
                                        <div style={formGroupStyle}><label style={labelStyle}>GitHub Link</label><input type="text" style={inputStyle} placeholder="GitHub Repository Link" value={proj.githubLink} onChange={e => handleUpdateProject(index, 'githubLink', e.target.value)} /></div>
                                    </div>
                                </div>
                            ))}
                            <button onClick={handleAddProject} style={{ width: '100%', padding: '1rem', background: 'transparent', border: '2px dashed #cbd5e1', color: '#64748b', borderRadius: '12px', fontWeight: 600, cursor: 'pointer' }}>+ Add Project</button>
                        </div>
                    )}

                    {/* STEP 5: PREVIEW & DOWNLOAD */}
                    {currentStep === 5 && (
                        <div className="step-content animation-fade-in">
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                                <div>
                                    <h2 style={{ fontSize: '1.5rem', color: '#0f172a', margin: 0 }}>Review & Download</h2>
                                    <p style={{ color: '#64748b', margin: 0 }}>Your professional resume is ready!</p>
                                </div>
                                <button onClick={() => window.print()} style={{ background: '#026bd6', color: 'white', padding: '0.8rem 1.5rem', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <i className="fa fa-download"></i> Download PDF
                                </button>
                            </div>

                            {/* Resume Preview Container */}
                            <div id="resume-preview-container" style={{ border: '1px solid #e2e8f0', padding: '3rem', borderRadius: '8px', background: 'white', color: '#334155', fontFamily: "'Inter', sans-serif" }}>
                                
                                <div style={{ textAlign: 'center', borderBottom: '2px solid #0f172a', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
                                    <h1 style={{ fontSize: '2.2rem', color: '#0f172a', margin: '0 0 0.5rem 0', textTransform: 'uppercase', letterSpacing: '2px' }}>{personalInfo.fullName || 'YOUR NAME'}</h1>
                                    <h3 style={{ fontSize: '1.2rem', color: '#026bd6', margin: '0 0 1rem 0' }}>{personalInfo.title || 'Professional Title'}</h3>
                                    
                                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.9rem', color: '#475569' }}>
                                        {personalInfo.email && <span><i className="fa fa-envelope" style={{marginRight:'5px'}}></i>{personalInfo.email}</span>}
                                        {personalInfo.phone && <span><i className="fa fa-phone" style={{marginRight:'5px'}}></i>{personalInfo.phone}</span>}
                                        {personalInfo.location && <span><i className="fa fa-map-marker-alt" style={{marginRight:'5px'}}></i>{personalInfo.location}</span>}
                                        {personalInfo.linkedin && <span><i className="fab fa-linkedin" style={{marginRight:'5px'}}></i>{personalInfo.linkedin}</span>}
                                        {personalInfo.github && <span><i className="fab fa-github" style={{marginRight:'5px'}}></i>{personalInfo.github}</span>}
                                    </div>
                                </div>

                                {personalInfo.objective && (
                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.6 }}>{personalInfo.objective}</p>
                                    </div>
                                )}

                                {education.length > 0 && education[0].degree && (
                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <h3 style={{ fontSize: '1.1rem', color: '#0f172a', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Education</h3>
                                        {education.map((edu, idx) => (
                                            <div key={idx} style={{ marginBottom: '1rem' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#0f172a' }}>
                                                    <span>{edu.degree}</span>
                                                    <span>{edu.startYear} - {edu.endYear}</span>
                                                </div>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569', fontSize: '0.95rem', marginTop: '4px' }}>
                                                    <span>{edu.institute}</span>
                                                    {edu.cgpa && <span>CGPA/Percentage: {edu.cgpa}</span>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {experience.length > 0 && experience[0].company && (
                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <h3 style={{ fontSize: '1.1rem', color: '#0f172a', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Experience</h3>
                                        {experience.map((exp, idx) => (
                                            <div key={idx} style={{ marginBottom: '1.2rem' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#0f172a' }}>
                                                    <span>{exp.role}</span>
                                                    <span>{exp.duration}</span>
                                                </div>
                                                <div style={{ color: '#026bd6', fontWeight: 600, fontSize: '0.95rem', marginTop: '2px', marginBottom: '6px' }}>{exp.company}</div>
                                                <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.5 }}>{exp.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {projects.length > 0 && projects[0].title && (
                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <h3 style={{ fontSize: '1.1rem', color: '#0f172a', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Projects</h3>
                                        {projects.map((proj, idx) => (
                                            <div key={idx} style={{ marginBottom: '1rem' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>
                                                    <span>{proj.title} {proj.githubLink && <span style={{fontSize:'0.8rem', fontWeight:'normal', color:'#026bd6', marginLeft:'10px'}}>{proj.githubLink}</span>}</span>
                                                </div>
                                                <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.5, marginBottom: '4px' }}>{proj.description}</p>
                                                {proj.techStack && <div style={{ fontSize: '0.85rem', color: '#64748b' }}><strong>Tech Stack:</strong> {proj.techStack}</div>}
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {skills.length > 0 && skills[0].items && (
                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <h3 style={{ fontSize: '1.1rem', color: '#0f172a', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Skills</h3>
                                        {skills.map((skill, idx) => (
                                            <div key={idx} style={{ marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                                                {skill.category && <strong style={{ color: '#0f172a', width: '150px', display: 'inline-block' }}>{skill.category}:</strong>}
                                                <span style={{ color: '#475569' }}>{skill.items}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}

                            </div>
                        </div>
                    )}

                    {/* Navigation Buttons */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #e2e8f0' }}>
                        <button 
                            onClick={prevStep}
                            disabled={currentStep === 1}
                            style={{ 
                                padding: '1rem 2rem', background: 'transparent', border: '1px solid #cbd5e1', 
                                color: currentStep === 1 ? '#94a3b8' : '#475569', borderRadius: '8px', 
                                fontWeight: 600, cursor: currentStep === 1 ? 'not-allowed' : 'pointer' 
                            }}
                        >
                            <i className="fa fa-chevron-left" style={{marginRight: '0.5rem'}}></i> Previous
                        </button>
                        
                        {currentStep < totalSteps ? (
                            <button 
                                onClick={nextStep}
                                style={{ 
                                    padding: '1rem 2.5rem', background: '#026bd6', border: 'none', 
                                    color: 'white', borderRadius: '8px', fontWeight: 600, cursor: 'pointer',
                                    boxShadow: '0 4px 14px rgba(2, 107, 214, 0.4)'
                                }}
                            >
                                Next <i className="fa fa-chevron-right" style={{marginLeft: '0.5rem'}}></i>
                            </button>
                        ) : (
                            <button 
                                onClick={() => navigate('/jobs')}
                                style={{ 
                                    padding: '1rem 2.5rem', background: '#22c55e', border: 'none', 
                                    color: 'white', borderRadius: '8px', fontWeight: 600, cursor: 'pointer',
                                    boxShadow: '0 4px 14px rgba(34, 197, 94, 0.4)'
                                }}
                            >
                                Find Jobs with this Resume
                            </button>
                        )}
                    </div>

                </div>
            </main>
            
            <Footer />
            
            {/* CSS for printing and animations */}
            <style>
                {`
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    #resume-preview-container, #resume-preview-container * {
                        visibility: visible;
                    }
                    #resume-preview-container {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        border: none !important;
                        padding: 0 !important;
                    }
                }
                .animation-fade-in {
                    animation: fadeIn 0.4s ease-in-out;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                `}
            </style>
        </div>
    );
};

export default ResumeBuilder;
