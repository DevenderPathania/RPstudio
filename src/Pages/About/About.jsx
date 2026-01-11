import React from 'react';
import './About.css';

const clients = [
    'Vogue', 'GQ', 'Nike', 'Adidas', 'Sony', 'Canon' // Placeholders
];

const About = () => {
    return (
        <div className="about-page">
            <div className="container">
                <div className="about-grid">
                    <div className="about-image">
                        <img src="https://picsum.photos/800/1000?random=1" alt="Photographer at work" />
                    </div>
                    <div className="about-content">
                        <h1>The Story</h1>
                        <p className="bio-text">
                            RP Studio is a creative space dedicated to capturing moments that feel like memories. Founded by [Name], we believe the best photos aren't staged—they are found.
                        </p>
                        <p>
                            We specialize in observing the quiet interruptions in the mundane, turning fleeting seconds into permanent records of the human experience.
                        </p>

                        <div className="client-wall">
                            <h3>Select Clients</h3>
                            <div className="client-logos">
                                {clients.map(client => (
                                    <span key={client} className="client-logo">{client}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
