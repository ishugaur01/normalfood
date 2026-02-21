import React from 'react';

const FoodNavbar = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 5%', alignItems: 'center', borderBottom: '1px solid #eee' }}>
      <h2 style={{ color: '#ff4757', margin: 0 }}>🍕 FoodieExpress</h2>
      <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
        <input type="text" placeholder="Search dish..." style={{ padding: '5px 15px', borderRadius: '15px', border: '1px solid #ccc' }} />
        <span style={{ cursor: 'pointer', fontSize: '20px' }}>🛒 <small style={{ background: 'red', color: 'white', padding: '2px 6px', borderRadius: '50%', fontSize: '10px' }}>3</small></span>
      </div>
    </div>
  );
};

export default FoodNavbar;