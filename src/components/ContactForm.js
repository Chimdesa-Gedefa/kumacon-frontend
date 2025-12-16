import React, { useState } from 'react';
import axios from 'axios';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        serviceType: 'General',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); // Stop page from reloading

        try {
            // 1. Send data to backend
            const response = await axios.post('http://localhost:5000/api/contact', formData);
            
            // 2. Success message
            alert(response.data.message); 
            
            // 3. Clear form
            setFormData({ name: '', email: '', phone: '', serviceType: 'General', message: '' });

        } catch (err) {
            console.error(err);
            alert("Something went wrong sending your message.");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Name" onChange={handleChange} value={formData.name} required />
            <input type="email" name="email" placeholder="Email" onChange={handleChange} value={formData.email} required />
            <input type="text" name="phone" placeholder="Phone" onChange={handleChange} value={formData.phone} />
            
            <select name="serviceType" onChange={handleChange} value={formData.serviceType}>
                <option value="General">General Inquiry</option>
                <option value="Construction">Construction</option>
                <option value="Renovation">Renovation</option>
            </select>

            <textarea name="message" placeholder="Your Message" onChange={handleChange} value={formData.message} required></textarea>
            
            <button type="submit">Send Message</button>
        </form>
    );
};

export default ContactForm;