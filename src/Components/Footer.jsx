import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            padding: '4rem 0',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            marginTop: 'auto',
            backgroundColor: 'var(--bg-primary)',
            position: 'relative',
            zIndex: 10
        }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>&copy; {new Date().getFullYear()} RP Studio. All rights reserved.</p>
                <div style={{ display: 'flex', gap: '2rem' }}>
                    <a href="#" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Terms of Service</a>
                    <a href="#" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Privacy Policy</a>
                    <a href="#" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Instagram</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
