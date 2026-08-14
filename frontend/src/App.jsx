import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import ApplyJob from './pages/ApplyJob';
import Compiler from './pages/Compiler';
import TopicPage from './components/TopicPage';
import Companies from './pages/Companies';
import Jobs from './pages/Jobs';
import JobDetails from './pages/JobDetails';
import Blogs from './pages/Blogs';
import BlogDetails from './pages/BlogDetails';
import Faqs from './pages/Faqs';
import ResumeBuilder from './pages/ResumeBuilder';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/apply" element={<ApplyJob />} />
        <Route path="/compiler" element={<Compiler />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/job-detail/:id" element={<JobDetails />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blog-detail/:id" element={<BlogDetails />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/resume-maker" element={<ResumeBuilder />} />
        <Route path="/aptitude" element={<TopicPage title="Aptitude Preparation" category="Aptitude" />} />
        <Route path="/dsa" element={<TopicPage title="DSA Problem Sheet" category="DSA" />} />
        <Route path="/technical" element={<TopicPage title="Technical Core" category="Technical" />} />
        <Route path="/hr" element={<TopicPage title="HR Interview Prep" category="HR" />} />
      </Routes>
    </Router>
  );
}

export default App;
