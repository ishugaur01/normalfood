import React from 'react';

const Categories = () => {
  const cats = ["All", "Breakfast", "Lunch", "Dinner", "Desserts"];
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', margin: '20px 0' }}>
      {cats.map(c => (
        <button key={c} style={{ padding: '8px 20px', borderRadius: '20px', border: '1px solid #ffa502', background: 'white', cursor: 'pointer', fontWeight: 'bold' }}>
          {c}
        </button>
      ))}
    </div>
  );
};

export default Categories;