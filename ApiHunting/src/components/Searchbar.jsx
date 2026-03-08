import React, { useState } from 'react';

const Searchbar = ({ onSearch }) => {
  const [search, setSearch] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    onSearch(search);
  };

  return (
    <form onSubmit={handleSearch} className="d-flex p-2 mx-2">
      <input
        type="text"
        className="form-control"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search anime..."
      />
      <button type="submit" className="btn btn-success mx-2">Search</button>
    </form>
  );
};

export default Searchbar;