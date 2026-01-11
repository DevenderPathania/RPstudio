import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    Randi-Pathania Studio
                </Link>

                {/* Desktop Navigation */}
                <div className="navbar-links">
                    <Link to="/portfolio" className="nav-link">Portfolio</Link>
                    <Link to="/services" className="nav-link">Services</Link>
                    <Link to="/about" className="nav-link">About</Link>
                    <Link to="/journal" className="nav-link">Journal</Link>
                    <Link to="/contact" className="nav-link">Contact</Link>
                </div>

                {/* Hamburger Menu Button */}
                <button
                    className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}
                    onClick={toggleMobileMenu}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                {/* Mobile Navigation */}
                <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
                    <Link to="/portfolio" className="mobile-nav-link">Portfolio</Link>
                    <Link to="/services" className="mobile-nav-link">Services</Link>
                    <Link to="/about" className="mobile-nav-link">About</Link>
                    <Link to="/journal" className="mobile-nav-link">Journal</Link>
                    <Link to="/contact" className="mobile-nav-link">Contact</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
