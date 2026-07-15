// SearchBar — debounced search input for Patient List page

import { Search, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import './SearchBar.css';

/**
 * Search bar with debounced input and clear button
 * @param {string} placeholder
 * @param {function} onSearch - called with debounced search term
 * @param {number} debounceMs - debounce delay in ms (default 300)
 */
export default function SearchBar({ placeholder = 'Search patients...', onSearch, debounceMs = 300 }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value);
    }, debounceMs);
    return () => clearTimeout(timer);
  }, [value, onSearch, debounceMs]);

  return (
    <div className="searchbar" role="search">
      <Search size={18} className="searchbar-icon" aria-hidden="true" />
      <input
        type="search"
        className="searchbar-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label={placeholder}
        id="patient-search-input"
      />
      {value && (
        <button
          type="button"
          className="searchbar-clear"
          onClick={() => setValue('')}
          aria-label="Clear search"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
