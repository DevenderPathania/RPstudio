import React from 'react';
import './Services.css';

const Services = () => {
    return (
        <div className="services-page">
            <div className="container">
                <header className="services-header">
                    <h1>Service Menu</h1>
                    <p>Choosing the right level of engagement for your vision.</p>
                </header>

                {/* The 3 Tiers */}
                <div className="services-tiers">
                    <div className="tier-card">
                        <h2>01</h2>
                        <h3>The Full Experience</h3>
                        <p className="tier-desc">Professional eyes paired with industry-standard gear. We handle the vision from start to finish.</p>
                        <ul className="tier-features">
                            <li>Lead Photographer/Videographer</li>
                            <li>Full Equipment Kit</li>
                            <li>Creative Direction</li>
                        </ul>
                        <div className="price-tag">From $500/half-day</div>
                    </div>

                    <div className="tier-card highlight">
                        <h2>02</h2>
                        <h3>Talent Only</h3>
                        <p className="tier-desc">Freelance Direction: Have the gear but need the eye? Hire our lead creators to bring your specific setup to life.</p>
                        <ul className="tier-features">
                            <li>Professional Operator</li>
                            <li>Technical Expertise</li>
                            <li>On-set Direction</li>
                        </ul>
                        <div className="price-tag">Day Rate: $400 - $700</div>
                    </div>

                    <div className="tier-card">
                        <h2>03</h2>
                        <h3>The Gear Hub</h3>
                        <p className="tier-desc">Equipment Hire: Premium camera bodies, lenses, and lighting kits available for your independent productions.</p>
                        <ul className="tier-features">
                            <li>Camera Bodies & Lenses</li>
                            <li>Lighting Setup</li>
                            <li>Gimbals & Support</li>
                        </ul>
                        <div className="price-tag">Rentals from $150/day</div>
                    </div>
                </div>

                {/* Service Matrix */}
                <section className="matrix-section">
                    <h2>Compare Options</h2>
                    <div className="matrix-container">
                        <table className="service-matrix">
                            <thead>
                                <tr>
                                    <th>Feature</th>
                                    <th>Full Production</th>
                                    <th>Talent Only</th>
                                    <th>Gear Rental</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Professional Photographer</td>
                                    <td>✅</td>
                                    <td>✅</td>
                                    <td>❌</td>
                                </tr>
                                <tr>
                                    <td>High-End Camera & Lenses</td>
                                    <td>✅</td>
                                    <td>❌</td>
                                    <td>✅</td>
                                </tr>
                                <tr>
                                    <td>Lighting & Audio Setup</td>
                                    <td>✅</td>
                                    <td>❌</td>
                                    <td>✅</td>
                                </tr>
                                <tr>
                                    <td>Post-Production/Editing</td>
                                    <td>✅</td>
                                    <td>Optional</td>
                                    <td>❌</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Gear Showcase */}
                <section className="gear-showcase">
                    <h2>The Gear Kit</h2>
                    <p className="section-subtitle">Industry standard tools for uncompromising quality.</p>

                    <div className="gear-categories">
                        <div className="gear-category">
                            <h4>The Glass</h4>
                            <p>Prime & Zoom Lenses (35mm, 50mm, 85mm, 24-70mm) for creamy bokeh and cinematic portraits.</p>
                        </div>
                        <div className="gear-category">
                            <h4>The Bodies</h4>
                            <p>High-Res Full Frame for prints & Cinema Line (FX Series) for motion production.</p>
                        </div>
                        <div className="gear-category">
                            <h4>Light & Shadow</h4>
                            <p>Profoto Strobes for fashion, Aperture LEDs for video, and various modifiers.</p>
                        </div>
                        <div className="gear-category">
                            <h4>Support</h4>
                            <p>Ronin Gimbals, Fluid-Head Tripods, and Tethering stations for real-time monitoring.</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Services;
