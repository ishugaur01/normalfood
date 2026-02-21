import React from 'react';

const ProductCard = ({ title, price, img, rating }) => {
  return (
    <div style={{ width: '250px', border: '1px solid #eee', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
      <img src={img} alt={title} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
      <div style={{ padding: '15px' }}>
        <h4 style={{ margin: '0 0 10px' }}>{title}</h4>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 'bold', color: '#ff6348' }}>${price}</span>
          <span style={{ fontSize: '14px', color: '#f1c40f' }}>⭐ {rating}</span>
        </div>
        <button style={{ width: '100%', marginTop: '15px', padding: '10px', border: 'none', background: '#ff6b81', color: 'white', borderRadius: '8px', cursor: 'pointer' }}>
          Order Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;