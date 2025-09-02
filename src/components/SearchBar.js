import React from 'react';

const SearchBar = ({ value, onChange, onSearch, disabled }) => {
  const handleInputChange = (field, newValue) => {
    onChange({ ...value, [field]: newValue });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onSearch();
    }
  };

  return (
    <form className="searchBar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Book title..."
        value={value.title}
        onChange={(e) => handleInputChange('title', e.target.value)}
        onKeyDown={handleKeyDown}
      />
      
      <input
        type="text"
        placeholder="Author name..."
        value={value.author}
        onChange={(e) => handleInputChange('author', e.target.value)}
        onKeyDown={handleKeyDown}
      />
      
      <input
        type="text"
        placeholder="Subject/genre..."
        value={value.subject}
        onChange={(e) => handleInputChange('subject', e.target.value)}
        onKeyDown={handleKeyDown}
      />
      
      <button type="submit" disabled={disabled}>
        Search
      </button>
    </form>
  );
};

export default SearchBar;
