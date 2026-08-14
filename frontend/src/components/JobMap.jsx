import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useNavigate } from 'react-router-dom';
import '../index.css';

// Fix Leaflet's default icon issue with Webpack/Vite
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const JobMap = ({ jobs }) => {
    const navigate = useNavigate();
    
    // Map cities to base coordinates
    const cityCoordinates = {
        "bangalore": [12.9716, 77.5946],
        "hyderabad": [17.3850, 78.4867],
        "pune": [18.5204, 73.8567],
        "chennai": [13.0827, 80.2707],
        "mumbai": [19.0760, 72.8777],
        "gurgaon": [28.4595, 77.0266],
        "noida": [28.5355, 77.3910],
        "delhi": [28.7041, 77.1025],
        "remote": [20.5937, 78.9629] // Center of India
    };

    // Prepare map points with jitter so markers don't overlap completely
    const mapPoints = jobs.map((job) => {
        let lat = null;
        let lng = null;
        
        const loc = (job.location || "").toLowerCase();
        
        // Find matching city
        for (const [city, coords] of Object.entries(cityCoordinates)) {
            if (loc.includes(city)) {
                // Add tiny random jitter (approx 0.05 deg = ~5km)
                lat = coords[0] + (Math.random() - 0.5) * 0.1;
                lng = coords[1] + (Math.random() - 0.5) * 0.1;
                break;
            }
        }
        
        // Fallback to center of India if location is unknown
        if (lat === null) {
            lat = 20.5937 + (Math.random() - 0.5) * 2;
            lng = 78.9629 + (Math.random() - 0.5) * 2;
        }

        return {
            ...job,
            lat,
            lng
        };
    });

    return (
        <div style={{ height: '600px', width: '100%', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', border: '1px solid var(--glass-border)', marginTop: '2rem' }}>
            <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                
                {mapPoints.map((job) => (
                    <Marker key={job.id} position={[job.lat, job.lng]}>
                        <Popup className="job-map-popup">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: '200px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <div style={{ width: '30px', height: '30px', borderRadius: '4px', background: `${job.color}20`, color: job.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <i className={`fa ${job.logo}`}></i>
                                    </div>
                                    <h3 style={{ margin: 0, fontSize: '1rem', color: '#0f172a' }}>{job.title}</h3>
                                </div>
                                <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b' }}><strong>{job.company}</strong></p>
                                <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b' }}><i className="fa fa-map-marker-alt"></i> {job.location}</p>
                                <p style={{ margin: 0, fontSize: '0.8rem', color: '#16a34a', fontWeight: 600 }}>{job.salary}</p>
                                <button 
                                    onClick={() => navigate(`/job-detail/${job.id}`, { state: { job } })}
                                    style={{ marginTop: '0.5rem', background: '#026bd6', color: 'white', border: 'none', padding: '0.5rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}
                                >
                                    View Job Details
                                </button>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default JobMap;
