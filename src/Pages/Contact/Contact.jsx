import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        projectType: '',
        message: '',
        agreedToTerms: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        // Submit logic
        alert("Thank you. We will be in touch shortly.");
    };

    return (
        <div className="contact-page">
            <div className="container contact-container">
                <div className="contact-info">
                    <h1>Get in Touch</h1>
                    <p>Available for commissions worldwide.</p>
                    <div className="contact-details">
                        <p>hello@rpstudio.com</p>
                        <p>+1 (555) 000-0000</p>
                        <p>Los Angeles, CA</p>
                    </div>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Project Type</label>
                        <select
                            name="projectType"
                            value={formData.projectType}
                            onChange={handleChange}
                            required
                        >
                            <option value="" disabled>Select an option</option>
                            <option value="editorial">Editorial / Fashion</option>
                            <option value="commercial">Commercial / Brand</option>
                            <option value="portrait">Private Session</option>
                            <option value="gear">Gear Rental Only</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Message</label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows="5"
                        ></textarea>
                    </div>

                    <div className="form-checkbox">
                        <input
                            type="checkbox"
                            name="agreedToTerms"
                            id="terms"
                            checked={formData.agreedToTerms}
                            onChange={handleChange}
                            required
                        />
                        <label htmlFor="terms">I agree to the <a href="#">Service Terms</a> regarding deposits and cancellations.</label>
                    </div>

                    <button type="submit" className="btn-primary">Send Message</button>
                </form>
            </div>
        </div>
    );
};

export default Contact;
