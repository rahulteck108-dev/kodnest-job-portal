import React from 'react';
import '../index.css';

const TopBar = () => {
    return (
        <div style={{ background: 'linear-gradient(to right, #3b82f6, #22c55e)', padding: '0.5rem 0' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', margin: '0 auto', padding: '0 5%' }}>
                <p style={{ color: 'white', fontSize: '0.875rem', marginRight: '1rem', margin: 0 }}>Empowering Future Citizens with Essential Life Skills</p>
                <div id="google_translate_element" style={{ background: 'rgba(255,255,255,0.9)', borderRadius: '4px', overflow: 'hidden', minHeight: '30px' }}></div>
            </div>
        </div>
    );
};

export default TopBar;
