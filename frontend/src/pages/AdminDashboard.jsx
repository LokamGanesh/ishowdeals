import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ItemCard from '../components/ItemCard';
import { Plus, X } from 'lucide-react';

const AdminDashboard = () => {
    const [items, setItems] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ title: '', category: '', price: '', size: '', fabric: '', image: '' });

    const fetchItems = () => {
        fetch('http://localhost:5000/api/items')
            .then(res => res.json())
            .then(data => setItems(data))
            .catch(err => console.error(err));
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/items', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            if (response.ok) {
                setShowForm(false);
                setFormData({ title: '', category: '', price: '', size: '', fabric: '', image: '' });
                fetchItems();
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={{ background: '#ffffff', minHeight: '100vh' }}>
            <Navbar />
            <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                    <div>
                        <h2 style={{ fontSize: '1.8rem', color: '#1a1a1a' }}>Inventory</h2>
                        <p style={{ color: '#666' }}>Manage store items.</p>
                    </div>
                    <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                        {showForm ? <X size={18} style={{ marginRight: '8px' }} /> : <Plus size={18} style={{ marginRight: '8px' }} />}
                        {showForm ? 'Cancel' : 'Add Item'}
                    </button>
                </div>

                {showForm && (
                    <div className="card animate-fade-in" style={{ padding: '30px', marginBottom: '40px', maxWidth: '700px', margin: '0 auto 40px' }}>
                        <h3 style={{ marginBottom: '20px', fontSize: '1.3rem', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>New Item</h3>
                        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                                <label className="form-label">Title</label>
                                <input className="form-input" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Category</label>
                                <input className="form-input" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Price</label>
                                <input className="form-input" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Size (e.g. S, M, L)</label>
                                <input className="form-input" value={formData.size} onChange={e => setFormData({ ...formData, size: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Fabric</label>
                                <input className="form-input" value={formData.fabric} onChange={e => setFormData({ ...formData, fabric: e.target.value })} />
                            </div>
                            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                                <label className="form-label">Image URL</label>
                                <input className="form-input" value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} required />
                            </div>
                            <div style={{ gridColumn: '1 / -1', marginTop: '10px' }}>
                                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add to Inventory</button>
                            </div>
                        </form>
                    </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' }}>
                    {items.map(item => (
                        <ItemCard key={item._id} item={item} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
