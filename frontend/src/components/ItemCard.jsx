import React from 'react';

const ItemCard = ({ item }) => {
    return (
        <div className="card" style={{ background: '#fff', border: '1px solid #f0f0f0' }}>
            <div style={{
                height: '260px',
                overflow: 'hidden',
                position: 'relative',
                background: '#f9f9f9'
            }}>
                {item.image ? (
                    <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ccc' }}>No Image</div>
                )}
                <div style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: 'var(--primary)',
                    color: '#fff',
                    padding: '4px 10px',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                }}>
                    {item.category}
                </div>
            </div>

            <div style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: '#222', fontWeight: 700 }}>{item.title}</h3>
                <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '12px' }}>
                    {item.size && <span style={{ marginRight: '12px' }}>Size: <strong>{item.size}</strong></span>}
                    {item.fabric && <span>Fabric: <strong>{item.fabric}</strong></span>}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '12px' }}>
                    {item.price && (
                        <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary)' }}>
                            {item.price}
                        </div>
                    )}

                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#388E3C', fontSize: '0.85rem', fontWeight: 500 }}>
                        In Stock
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItemCard;
