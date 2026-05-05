import React, { useState, useEffect, useRef } from 'react';
import medicationsData from '../data/medications.json';
import './SearchBar.css';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [expandedDrugs, setExpandedDrugs] = useState({});
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);

  // Debounce logic
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 150);
    return () => clearTimeout(handler);
  }, [query]);

  // Search filtering
  useEffect(() => {
    if (debouncedQuery.trim() === '') {
      setResults([]);
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }

    const filtered = medicationsData.filter(med => 
      med.baseName.toLowerCase().includes(debouncedQuery.toLowerCase())
    );
    setResults(filtered);
    setIsOpen(true);
    setActiveIndex(-1);
  }, [debouncedQuery]);

  // Click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [wrapperRef]);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (!isOpen || results.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex(prev => (prev < results.length - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(prev => (prev > 0 ? prev - 1 : 0));
    } else if (e.key === 'Enter') {
      if (activeIndex >= 0 && activeIndex < results.length) {
        const selectedBaseName = results[activeIndex].baseName;
        // Toggle expansion on Enter
        setExpandedDrugs(prev => ({...prev, [selectedBaseName]: !prev[selectedBaseName]}));
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleSelect = (name) => {
    // We now handle select by expanding the row, not closing the dropdown.
    setExpandedDrugs(prev => ({...prev, [name]: !prev[name]}));
    inputRef.current?.focus();
  };

  return (
    <div className="search-wrapper" ref={wrapperRef}>
      <div className="search-input-container">
        <svg 
          className="search-icon" 
          aria-hidden="true" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input 
          ref={inputRef}
          type="text" 
          className="search-input" 
          placeholder="Search for a medication..." 
          aria-label="Search for a medication"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => { if(query) setIsOpen(true) }}
          onKeyDown={handleKeyDown}
          role="combobox"
          aria-expanded={isOpen}
          aria-controls="search-dropdown"
          aria-activedescendant={activeIndex >= 0 ? `result-${activeIndex}` : undefined}
        />
        {query && (
          <button 
            className="clear-btn" 
            aria-label="Clear search" 
            onClick={() => { setQuery(''); inputRef.current?.focus(); }}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <ul id="search-dropdown" className="dropdown-menu" role="listbox">
          {results.map((med, index) => {
            const isExpanded = !!expandedDrugs[med.baseName];
            return (
              <React.Fragment key={index}>
                <li 
                  id={`result-${index}`}
                  role="option"
                  aria-selected={activeIndex === index}
                  className={`dropdown-item-group ${activeIndex === index ? 'active' : ''}`}
                  onClick={() => handleSelect(med.baseName)}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  <div className="med-info-container">
                    <div className="med-name">{med.baseName}</div>
                    <div className="med-details">
                      {med.doses.length} {med.doses.length === 1 ? 'dose option' : 'dose options'} available
                    </div>
                  </div>
                  <div className={`chevron ${isExpanded ? 'expanded' : ''}`}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </div>
                </li>
                
                {isExpanded && med.doses.map((dose, doseIndex) => (
                  <li key={`${index}-${doseIndex}`} className="dose-group">
                    <div className="dose-header">
                      <span className="med-dose">{dose.doseName}</span>
                      <span className="separator" aria-hidden="true">|</span>
                      <span className="med-count">{dose.pillCount} pills</span>
                    </div>
                    <ul className="sources-list">
                      {dose.sources.map((source, sourceIndex) => (
                        <li key={sourceIndex} className="source-item">
                           <a 
                            href={source.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="drug-link-btn"
                            onClick={(e) => e.stopPropagation()}
                            title={`View on ${source.pharmacy}`}
                            aria-label={`Open ${source.pharmacy} page in new tab`}
                          >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                              <polyline points="15 3 21 3 21 9"></polyline>
                              <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                          </a>
                          <div className="source-info">
                             <span className={`pharmacy-badge pharmacy-${source.pharmacy.toLowerCase().replace(/ /g, '-')}`}>
                               {source.pharmacy}
                             </span>
                             <span className="source-price">{source.price}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </React.Fragment>
            );
          })}
        </ul>
      )}
      {isOpen && debouncedQuery && results.length === 0 && (
        <div className="dropdown-menu">
          <div className="no-results">
            <svg className="no-results-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <p>No medications found matching "{debouncedQuery}"</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
