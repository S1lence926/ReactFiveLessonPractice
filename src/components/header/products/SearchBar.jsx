import React, { useState } from 'react'; 
export const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleAction = () => {
    onSearch(query);
  };

  return (
    <div style={{ textAlign: 'center', margin: '30px 0' }}>
      <input 
        type="text" 
        placeholder="Search products..." 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleAction()}
        style={{ padding: '10px', width: '300px', borderRadius: '4px 0 0 4px', border: '1px solid #ccc' }}
      />
      <button onClick={handleAction} style={{ padding: '10px 20px', borderRadius: '0 4px 4px 0', cursor: 'pointer' }}>
        Search
      </button>
    </div>
  );
};