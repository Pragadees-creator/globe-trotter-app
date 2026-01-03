import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for contacting us! We will get back to you shortly.');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div style={{ paddingBottom: '2rem' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Contact Support</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>
                Have questions about your booking? We're here to help 24/7.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' }}>

                {/* Contact Form */}
                <div className="glass-panel" style={{ padding: '2.5rem' }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Send us a message</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Name</label>
                            <input
                                type="text"
                                className="form-input"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                className="form-input"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Message</label>
                            <textarea
                                className="form-input"
                                rows="5"
                                required
                                style={{ resize: 'vertical' }}
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', gap: '0.5rem' }}>
                            <Send size={18} /> Send Message
                        </button>
                    </form>
                </div>

                {/* Contact Info */}
                <div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                            <div style={{
                                width: '50px', height: '50px', borderRadius: '12px',
                                background: 'rgba(59, 130, 246, 0.1)', color: 'var(--primary-color)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Email Us</h3>
                                <p style={{ color: 'var(--text-muted)' }}>support@globetrotter.com</p>
                                <p style={{ color: 'var(--text-muted)' }}>bookings@globetrotter.com</p>
                            </div>
                        </div>

                        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                            <div style={{
                                width: '50px', height: '50px', borderRadius: '12px',
                                background: 'rgba(59, 130, 246, 0.1)', color: 'var(--primary-color)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Call Us</h3>
                                <p style={{ color: 'var(--text-muted)' }}>+1 (555) 123-4567</p>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Mon-Fri, 9am - 6pm EST</p>
                            </div>
                        </div>

                        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                            <div style={{
                                width: '50px', height: '50px', borderRadius: '12px',
                                background: 'rgba(59, 130, 246, 0.1)', color: 'var(--primary-color)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Visit HQ</h3>
                                <p style={{ color: 'var(--text-muted)' }}>
                                    123 Adventure Plaza<br />
                                    New York, NY 10001
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default Contact;
