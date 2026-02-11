import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import ItemCard from '../components/ItemCard';

const UserDashboard = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/items')
            .then(res => res.json())
            .then(data => {
                setItems(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <div style={{ background: '#ffffff', minHeight: '100vh' }}>
            <Navbar />
            <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
                <div style={{ marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '10px', color: '#1a1a1a' }}>Shop Collection</h2>
                    <p style={{ color: '#666' }}>Fresh arrivals available in store today.</p>
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '4rem', color: '#888' }}>
                        Loading items...
                    </div>
                ) : (
                    <div className="animate-fade-in" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: '30px'
                    }}>
                        {items.map(item => (
                            <ItemCard key={item._id} item={item} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserDashboard;
