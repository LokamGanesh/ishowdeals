import React from 'react';
import Navbar from '../components/Navbar';
import { ArrowRight, Star, ShoppingBag, Truck, MapPin, Clock, Mail, Phone, Instagram, Facebook, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Welcome = () => {
    return (
        <div className="welcome-page">
            <Navbar />

            {/* Hero Section */}
            <section style={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(180deg, #ffffff 0%, #f0fff4 100%)', // Removed banner image
                textAlign: 'center',
                padding: '0 20px',
                position: 'relative'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    // background: 'rgba(255,255,255,0.4)', // Removed overlay as banner is gone
                    zIndex: 1
                }}></div>

                <div className="container animate-fade-in" style={{ position: 'relative', zIndex: 2 }}>
                    {/* Removed Flagship Store Badge */}
                    <h1 style={{
                        fontSize: 'clamp(3.5rem, 8vw, 6rem)',
                        marginBottom: '30px',
                        color: '#111',
                        lineHeight: 1.1,
                        letterSpacing: '-2px',
                        textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                        Welcome to <br />
                        <span style={{ color: '#E53935' }}>IShow</span> <span style={{ color: 'var(--primary)' }}>Deals</span>
                    </h1>
                    <p style={{
                        fontSize: '1.4rem',
                        color: '#444',
                        maxWidth: '700px',
                        margin: '0 auto 50px',
                        lineHeight: 1.8,
                        fontWeight: 500
                    }}>
                        Your ultimate destination for premium fashion. We bring you the finest collection of apparel and accessories, curated for style and comfort.
                    </p>
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                        <Link to="/login" className="btn btn-primary" style={{ padding: '16px 48px', fontSize: '1.1rem' }}>
                            Start Shopping <ArrowRight size={20} style={{ marginLeft: '12px' }} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* About Us Section */}
            <section style={{ padding: '100px 20px', background: '#fff' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '24px', color: '#111' }}>Our Story</h2>
                        <p style={{ fontSize: '1.1rem', color: '#555', marginBottom: '24px', lineHeight: 1.8 }}>
                            Founded in 2024, IShowDeals started with a simple mission: to make high-quality fashion accessible to everyone. We believe that style shouldn't come with a compromise on quality or your wallet.
                        </p>
                        <p style={{ fontSize: '1.1rem', color: '#555', lineHeight: 1.8 }}>
                            Our dedicated team scours the globe to bring you the latest trends and timeless classics. Every item in our store is hand-picked for its craftsmanship and style.
                        </p>
                    </div>
                    <div style={{
                        height: '400px',
                        background: '#fff', // Changed to white to likely match logo bg better
                        borderRadius: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                        border: '1px solid #eee',
                        overflow: 'hidden' // Ensure no overflow
                    }}>
                        <img src="/logo.png" alt="IShowDeals Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                </div>
            </section>

            {/* Stats / Features Grid */}
            < section style={{ padding: '80px 20px', background: '#f9fafb' }}>
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '40px'
                    }}>
                        {[
                            { icon: <Star size={40} color="var(--primary)" />, title: "Top Rated", desc: "4.9/5 Average Rating" },
                            { icon: <ShoppingBag size={40} color="var(--primary)" />, title: "Curated Items", desc: "Hand-picked Selection" },
                            { icon: <MapPin size={40} color="var(--primary)" />, title: "Local Store", desc: "Visit us in person" }
                        ].map((feature, idx) => (
                            <div key={idx} className="card" style={{
                                padding: '40px',
                                textAlign: 'center',
                                background: '#fff',
                                border: '1px solid #eee',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.02)'
                            }}>
                                <div style={{
                                    width: '80px', height: '80px', background: '#f0fff4', borderRadius: '50%',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px'
                                }}>
                                    {feature.icon}
                                </div>
                                <h3 style={{ marginBottom: '12px', fontSize: '1.4rem' }}>{feature.title}</h3>
                                <p style={{ color: '#666', fontSize: '1rem' }}>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section >

            {/* Premium Info / Contact Section */}
            <section style={{ padding: '100px 20px', background: '#111', color: '#fff', position: 'relative', overflow: 'hidden' }}>
                {/* Background decoration */}
                <div style={{ position: 'absolute', top: '-50px', left: '-50px', width: '200px', height: '200px', background: 'var(--primary)', opacity: '0.1', borderRadius: '50%', filter: 'blur(80px)' }}></div>
                <div style={{ position: 'absolute', bottom: '-50px', right: '-50px', width: '300px', height: '300px', background: 'var(--primary)', opacity: '0.1', borderRadius: '50%', filter: 'blur(100px)' }}></div>

                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '60px' }}>

                        {/* Visit Us Card */}
                        <div style={{
                            background: 'rgba(255,255,255,0.03)',
                            padding: '30px', // Reduced from 50px
                            borderRadius: '20px',
                            border: '1px solid rgba(255,255,255,0.05)',
                            backdropFilter: 'blur(10px)',
                            transition: 'transform 0.3s ease',
                            textAlign: 'center'
                        }}
                            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = 'var(--primary)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; }}
                        >
                            <div style={{ width: '50px', height: '50px', background: 'rgba(76, 175, 80, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'var(--primary)' }}>
                                <MapPin size={24} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', color: '#fff' }}>Visit Our Store</h3>

                            <div style={{ marginBottom: '24px' }}>
                                <p style={{ fontSize: '1.1rem', color: '#fff', fontWeight: '600', marginBottom: '6px' }}>Flagship Location</p>
                                <p style={{ color: '#aaa', lineHeight: 1.5, fontSize: '0.95rem' }}>123 Fashion Avenue<br />Metro City, MC 54321</p>
                            </div>

                            <div>
                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', marginBottom: '10px' }}>
                                    <Clock size={16} /> <span style={{ fontWeight: '600', letterSpacing: '0.5px', fontSize: '0.9rem' }}>OPENING HOURS</span>
                                </div>
                                <p style={{ color: '#ccc', fontSize: '0.95rem' }}>Mon - Fri: 10:00 AM - 9:00 PM</p>
                                <p style={{ color: '#ccc', fontSize: '0.95rem' }}>Sat - Sun: 11:00 AM - 7:00 PM</p>
                            </div>
                        </div>

                        {/* Get in Touch Card */}
                        <div style={{
                            background: 'rgba(255,255,255,0.03)',
                            padding: '30px', // Reduced from 50px
                            borderRadius: '20px',
                            border: '1px solid rgba(255,255,255,0.05)',
                            backdropFilter: 'blur(10px)',
                            transition: 'transform 0.3s ease',
                            textAlign: 'center'
                        }}
                            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = 'var(--primary)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; }}
                        >
                            <div style={{ width: '50px', height: '50px', background: 'rgba(76, 175, 80, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'var(--primary)' }}>
                                <Phone size={24} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', color: '#fff' }}>Get in Touch</h3>

                            <div style={{ marginBottom: '20px' }}>
                                <p style={{ color: '#aaa', marginBottom: '4px', fontSize: '0.9rem' }}>Call Us Directly</p>
                                <p style={{ fontSize: '1.3rem', color: '#fff', fontWeight: '700' }}>+1 (555) 123-4567</p>
                            </div>

                            <div style={{ marginBottom: '30px' }}>
                                <p style={{ color: '#aaa', marginBottom: '4px', fontSize: '0.9rem' }}>Email Support</p>
                                <a href="mailto:hello@ishowdeals.com" style={{ fontSize: '1.1rem', color: 'var(--primary)', textDecoration: 'none' }}>hello@ishowdeals.com</a>
                            </div>

                            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                                {['Instagram', 'Facebook', 'Twitter'].map((social, idx) => (
                                    <a key={idx} href="#" style={{
                                        width: '40px', height: '40px',
                                        borderRadius: '50%',
                                        background: 'rgba(255,255,255,0.1)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: '#fff', transition: 'all 0.2s'
                                    }}
                                        onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--primary)'; e.currentTarget.style.transform = 'scale(1.1)'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'scale(1)'; }}
                                    >
                                        {idx === 0 ? <Instagram size={18} /> : idx === 1 ? <Facebook size={18} /> : <Twitter size={18} />}
                                    </a>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <footer style={{ background: '#000', color: '#666', padding: '30px 20px', textAlign: 'center', borderTop: '1px solid #222' }}>
                <p>&copy; 2024 IShowDeals. All rights reserved.</p>
            </footer>
        </div >
    );
};

export default Welcome;
