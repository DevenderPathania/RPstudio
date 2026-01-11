import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    useEffect(() => {
        // Reveal animation logic could go here
        const title = document.querySelector('.hero-title');
        if (title) {
            title.style.opacity = '0';
            title.style.transform = 'translateY(20px)';
            setTimeout(() => {
                title.style.transition = 'all 1s ease';
                title.style.opacity = '1';
                title.style.transform = 'translateY(0)';
            }, 100);
        }
    }, []);

    return (
        <div className="home-container">
            <div className="hero-section">
                <div className="hero-bg">
                    {/* Ideally a video loop, using a high-quality placeholder image for now */}
                    <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop" alt="Cinematic Background" />
                    <div className="hero-overlay"></div>
                </div>
                <div className="hero-content">
                    <h1 className="hero-title">RP Studio</h1>
                    <p className="hero-subtitle">Documenting the human condition through light and shadow.</p>

                    <div className="hero-actions">
                        <Link to="/portfolio" className="btn-primary">View Portfolio</Link>
                        <Link to="/services" className="btn-outline">Hire Talent</Link>
                        <Link to="/services" className="btn-outline">Rent Gear</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
