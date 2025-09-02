# 📚 Book Finder - Complete Step-by-Step Build Guide

A comprehensive guide to build a modern Book Finder application from scratch using React, featuring dark/light themes, responsive design, and beautiful animations.

## 🎯 What You'll Build

A fully-featured book search application with:
- ✨ Beautiful, modern UI with dark/light theme toggle
- 🔍 Multi-field search (title, author, subject)
- 📱 Fully responsive design
- 🎨 Smooth animations and hover effects
- 📖 Book cards with covers, metadata, and links
- 🔄 Working pagination
- ⚡ Loading states and error handling

## 🛠️ Prerequisites

- Node.js (version 14 or higher)
- Basic knowledge of React, CSS, and JavaScript
- Text editor (VS Code recommended)

## 📋 Step 1: Project Setup

### 1.1 Create React App
```bash
npx create-react-app book-finder
cd book-finder
npm start
```

### 1.2 Clean Up Default Files
```bash
# Remove unnecessary files
rm src/logo.svg
rm src/App.test.js
rm src/reportWebVitals.js
rm src/setupTests.js
```

### 1.3 Update package.json (optional)
```json
{
  "name": "book-finder",
  "version": "1.0.0",
  "description": "A beautiful book search application",
  "keywords": ["react", "books", "search", "library"],
  "author": "Your Name"
}
```

## 📁 Step 2: Project Structure

Create the following folder structure:

```
src/
├── components/
│   ├── SearchBar.js
│   ├── BookList.js
│   ├── BookCard.js
│   └── ThemeToggle.js
├── contexts/
│   └── ThemeContext.js
├── App.js
├── App.css
├── index.js
└── index.css
```

Create directories:
```bash
mkdir src/components src/contexts
```

## 🎨 Step 3: Design System & CSS Variables

### 3.1 Replace `src/index.css` with Theme System

```css
:root {
  /* Dark theme (default) */
  --bg: #0f172a;
  --card: #0b1222;
  --muted: #94a3b8;
  --text: #e2e8f0;
  --accent: #22c55e;
  --accent-2: #3b82f6;
  --error: #ef4444;
  --border: rgba(255, 255, 255, 0.08);
  --card-border: rgba(255, 255, 255, 0.06);
  --input-bg: rgba(12, 18, 34, 0.75);
  --search-bg: rgba(255, 255, 255, 0.04);
  --glow: rgba(34, 197, 94, 0.3);
}

/* Light theme */
.light {
  --bg: #ffffff;
  --card: #f8fafc;
  --muted: #64748b;
  --text: #1e293b;
  --accent: #059669;
  --accent-2: #2563eb;
  --error: #dc2626;
  --border: rgba(0, 0, 0, 0.08);
  --card-border: rgba(0, 0, 0, 0.06);
  --input-bg: rgba(255, 255, 255, 0.9);
  --search-bg: rgba(0, 0, 0, 0.04);
  --glow: rgba(5, 150, 105, 0.3);
}

* {
  box-sizing: border-box;
}

html, body, #root {
  height: 100%;
}

#root {
  display: flex;
  flex-direction: column;
}

body {
  margin: 0;
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto,
    Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji";
  background: var(--bg);
  color: var(--text);
  transition: background-color 0.3s ease, color 0.3s ease;
}

/* Dark theme background gradient */
.dark body {
  background: linear-gradient(180deg, #0b1222 0%, #0f172a 100%);
}

/* Light theme background gradient */
.light body {
  background: linear-gradient(180deg, #f1f5f9 0%, #ffffff 100%);
}

button, input, select {
  font: inherit;
  color: inherit;
}

/* Container and layout */
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px 16px 0;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* Continue adding all styles... (this is just the beginning) */
```

## 🔧 Step 4: Theme Context

### 4.1 Create Theme Context (`src/contexts/ThemeContext.js`)

```javascript
import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    // Check localStorage for saved theme preference
    const saved = localStorage.getItem('book-finder-theme');
    return saved ? saved === 'dark' : true; // Default to dark theme
  });

  useEffect(() => {
    // Save theme preference to localStorage
    localStorage.setItem('book-finder-theme', isDark ? 'dark' : 'light');
    
    // Apply theme class to document
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.classList.toggle('light', !isDark);
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
```

### 4.2 Update `src/index.js` to Include Theme Provider

```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { ThemeProvider } from './contexts/ThemeContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
```

## 🎛️ Step 5: Theme Toggle Component

### 5.1 Create Theme Toggle (`src/components/ThemeToggle.js`)

```javascript
import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="theme-toggle">
      <label className="toggle-switch">
        <input
          type="checkbox"
          checked={isDark}
          onChange={toggleTheme}
          aria-label="Toggle dark/light theme"
        />
        <span className="slider">
          <span className="slider-icon">
            {isDark ? '🌙' : '☀️'}
          </span>
        </span>
      </label>
    </div>
  );
};

export default ThemeToggle;
```

### 5.2 Add Theme Toggle CSS to `index.css`

```css
/* Theme Toggle Styles */
.theme-toggle {
  display: flex;
  align-items: center;
  user-select: none;
}

.toggle-switch {
  position: relative;
  display: inline-block;
  width: 60px;
  height: 30px;
  cursor: pointer;
}

.toggle-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--muted);
  transition: 0.4s;
  border-radius: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.slider:before {
  position: absolute;
  content: "";
  height: 22px;
  width: 22px;
  left: 4px;
  background-color: white;
  transition: 0.4s;
  border-radius: 50%;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.3);
}

input:checked + .slider {
  background: var(--accent);
  box-shadow: 0 4px 12px var(--glow);
}

input:checked + .slider:before {
  transform: translateX(30px);
}

.slider-icon {
  position: absolute;
  z-index: 1;
  font-size: 14px;
  transition: all 0.4s;
}

input:checked + .slider .slider-icon {
  transform: translateX(-15px);
}

input:not(:checked) + .slider .slider-icon {
  transform: translateX(15px);
}
```

## 🔍 Step 6: Search Bar Component

### 6.1 Create Search Bar (`src/components/SearchBar.js`)

```javascript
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
```

### 6.2 Add Search Bar CSS to `index.css`

```css
.searchBar {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr auto;
  gap: 12px;
  background: var(--search-bg);
  padding: 16px;
  border-radius: 16px;
  position: sticky;
  top: 16px;
  z-index: 10;
  backdrop-filter: saturate(140%) blur(20px);
  border: 1px solid var(--border);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
}

.searchBar input {
  padding: 12px 16px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--input-bg);
  transition: all 0.3s ease;
  font-size: 14px;
}

.searchBar input:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--glow);
  transform: translateY(-1px);
}

.searchBar input::placeholder {
  color: var(--muted);
  opacity: 0.7;
}

.searchBar button {
  padding: 12px 20px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%);
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
  position: relative;
  overflow: hidden;
}

.searchBar button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s;
}

.searchBar button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px var(--glow);
}

.searchBar button:hover:not(:disabled)::before {
  left: 100%;
}

.searchBar button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Mobile responsive search bar */
@media (max-width: 768px) {
  .searchBar {
    padding: 14px;
    gap: 10px;
    border-radius: 12px;
    position: static;
    backdrop-filter: none;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    grid-template-columns: 1fr 1fr;
  }
  .searchBar button {
    grid-column: 1 / -1;
    margin-top: 8px;
  }
}

@media (max-width: 480px) {
  .searchBar {
    padding: 12px;
    gap: 8px;
    grid-template-columns: 1fr;
  }
}
```

## 📖 Step 7: Book Card Component

### 7.1 Create Book Card (`src/components/BookCard.js`)

```javascript
import React, { useState } from 'react';

const BookCard = ({ book }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const openLibraryUrl = book.key ? `https://openlibrary.org${book.key}` : null;

  return (
    <div className="card">
      {book.cover && !imageError ? (
        <img
          src={book.cover}
          alt={`Cover of ${book.title}`}
          className="thumb"
          onError={handleImageError}
          onLoad={handleImageLoad}
          style={{
            opacity: imageLoading ? 0.7 : 1,
            transition: 'opacity 0.3s ease'
          }}
        />
      ) : (
        <div className="thumb no-cover">
          No Cover
        </div>
      )}
      
      <div className="cardBody">
        <div className="cardTitle">{book.title || 'Unknown Title'}</div>
        
        <div className="cardMeta">
          <div className="cardMeta-row">
            <div className="cardMeta-author">by {book.author}</div>
            <div className="cardMeta-year">{book.year}</div>
          </div>
          
          {book.edition_count && (
            <div className="cardMeta-editions">
              {book.edition_count} edition{book.edition_count !== 1 ? 's' : ''} available
            </div>
          )}
        </div>
        
        {book.subjects && book.subjects.length > 0 && (
          <div className="tags">
            {book.subjects.slice(0, 3).map((subject, index) => (
              <span key={index} className="tag">
                {subject}
              </span>
            ))}
          </div>
        )}
        
        {openLibraryUrl && (
          <a 
            href={openLibraryUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="book-link"
          >
            View Details
          </a>
        )}
      </div>
    </div>
  );
};

export default BookCard;
```

### 7.2 Add Book Card CSS to `index.css`

```css
.card {
  background: var(--card);
  border: 1px solid var(--card-border);
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
  opacity: 0;
  transition: opacity 0.3s ease;
}

.card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15), 0 8px 25px var(--glow);
  border-color: var(--accent);
}

.card:hover::before {
  opacity: 1;
}

.card:active {
  transform: translateY(-6px) scale(1.01);
  transition: all 0.1s ease;
}

.thumb {
  width: 100%;
  height: 280px;
  object-fit: cover;
  background: var(--card);
  position: relative;
  transition: all 0.3s ease;
}

.card:hover .thumb {
  transform: scale(1.05);
}

.thumb::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.05) 100%);
  pointer-events: none;
}

.thumb.no-cover {
  background: linear-gradient(135deg, var(--search-bg), var(--card));
  color: var(--muted);
  border: 2px dashed var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  position: relative;
}

.thumb.no-cover::before {
  content: '📚';
  font-size: 2.5rem;
  margin-bottom: 8px;
  opacity: 0.6;
  display: block;
}

.thumb.no-cover::after {
  background: none;
}

.cardBody {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
  position: relative;
}

.cardTitle {
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--text);
  margin-bottom: 4px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.2s ease;
}

.card:hover .cardTitle {
  color: var(--accent);
}

.cardMeta {
  color: var(--muted);
  font-size: 14px;
  line-height: 1.4;
}

.cardMeta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.cardMeta-author {
  font-weight: 600;
  color: var(--text);
  opacity: 0.9;
}

.cardMeta-year {
  font-size: 12px;
  background: var(--search-bg);
  padding: 2px 8px;
  border-radius: 12px;
  border: 1px solid var(--border);
}

.cardMeta-editions {
  font-size: 12px;
  color: var(--muted);
  font-style: italic;
}

.book-link {
  color: var(--accent);
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 0;
  transition: all 0.2s ease;
  margin-top: auto;
}

.book-link:hover {
  color: var(--accent-2);
  transform: translateX(4px);
}

.book-link::after {
  content: '→';
  transition: transform 0.2s ease;
}

.book-link:hover::after {
  transform: translateX(2px);
}

.tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 8px;
}

.tag {
  font-size: 11px;
  color: var(--muted);
  background: var(--search-bg);
  border: 1px solid var(--border);
  padding: 4px 10px;
  border-radius: 16px;
  transition: all 0.2s ease;
  font-weight: 500;
}

.tag:hover {
  background: var(--accent);
  color: white;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px var(--glow);
}
```

## 📋 Step 8: Book List Component

### 8.1 Create Book List (`src/components/BookList.js`)

```javascript
import React from 'react';
import BookCard from './BookCard';

const BookList = ({ books }) => {
  if (!books || books.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📚</div>
        <p className="empty-message">No books found</p>
        <p className="empty-subtitle">Try adjusting your search terms or search for different keywords</p>
      </div>
    );
  }

  return (
    <div className="grid">
      {books.map((book, index) => (
        <BookCard key={book.key || index} book={book} />
      ))}
    </div>
  );
};

export default BookList;
```

### 8.2 Add Book List CSS to `index.css`

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  animation: fadeIn 0.6s ease-out;
  padding: 8px 0;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Empty state styles */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: clamp(32px, 6vh, 64px) 24px;
  min-height: clamp(200px, 30vh, 300px);
}

.empty-icon {
  font-size: clamp(2.5rem, 6vw, 4rem);
  margin-bottom: 16px;
  opacity: 0.7;
}

.empty-message {
  font-size: clamp(1.125rem, 3.5vw, 1.5rem);
  font-weight: 600;
  color: var(--text);
  margin: 0 0 8px 0;
}

.empty-subtitle {
  font-size: clamp(0.875rem, 2.5vw, 1rem);
  color: var(--muted);
  margin: 0;
  opacity: 0.8;
  max-width: 400px;
  line-height: 1.4;
}
```

## 🔧 Step 9: Main App Component

### 9.1 Replace `src/App.js`

```javascript
import React, { useEffect, useMemo, useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import BookList from './components/BookList';
import ThemeToggle from './components/ThemeToggle';

// Helper to build Open Library cover URL
const getCoverUrl = (doc) => {
  if (doc.cover_i) {
    return `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`;
  }
  if (doc.isbn && doc.isbn.length > 0) {
    return `https://covers.openlibrary.org/b/isbn/${doc.isbn[0]}-M.jpg`;
  }
  return null;
};

function App() {
  const [query, setQuery] = useState({ title: '', author: '', subject: '' });
  const [results, setResults] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [totalFound, setTotalFound] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);

  const canSearch = useMemo(() => {
    return query.title.trim() || query.author.trim() || query.subject.trim();
  }, [query]);

  const fetchBooks = async (opts = {}) => {
    const { newPage, resetPage } = opts;
    const nextPage = resetPage ? 1 : (newPage ?? page);
    
    if (!canSearch) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    setError('');
    setHasSearched(true);

    const params = new URLSearchParams();
    if (query.title.trim()) params.set('title', query.title.trim());
    if (query.author.trim()) params.set('author', query.author.trim());
    if (query.subject.trim()) params.set('subject', query.subject.trim());
    params.set('page', String(nextPage));
    params.set('limit', '20'); // Set consistent page size

    try {
      const res = await fetch(`https://openlibrary.org/search.json?${params.toString()}`);
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      
      const data = await res.json();
      
      const mapped = (data.docs || []).map((d) => ({
        key: d.key,
        title: d.title,
        author: d.author_name?.join(', ') || 'Unknown',
        year: d.first_publish_year || '—',
        cover: getCoverUrl(d),
        edition_count: d.edition_count,
        subjects: d.subject ? d.subject.slice(0, 5) : [],
      }));
      
      setResults(mapped);
      setTotalFound(data.numFound || 0);
      setPage(nextPage);
    } catch (e) {
      setError(e.message || 'Something went wrong. Please try again.');
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = () => {
    fetchBooks({ resetPage: true });
  };

  const onNext = () => {
    fetchBooks({ newPage: page + 1 });
  };
  
  const onPrev = () => {
    if (page > 1) {
      fetchBooks({ newPage: page - 1 });
    }
  };

  // Calculate pagination info
  const itemsPerPage = 20;
  const totalPages = Math.ceil(totalFound / itemsPerPage);
  const hasNextPage = page < totalPages && results.length === itemsPerPage;
  const hasPrevPage = page > 1;

  return (
    <div className="container">
      <div className="main-content">
        <header className="header">
          <div className="header-top">
            <h1>Book Finder</h1>
            <ThemeToggle />
          </div>
          <p className="subtitle">Search millions of books from Open Library.</p>
        </header>

        <SearchBar
          value={query}
          onChange={setQuery}
          onSearch={handleSearch}
          disabled={!canSearch || isLoading}
        />

        {error && <div className="error" role="alert">{error}</div>}
        {isLoading && <div className="loading">Loading results…</div>}

        {!hasSearched && !isLoading && (
          <div className="initial-state">
            <div className="initial-icon">📖</div>
            <h2 className="initial-message">Welcome to Book Finder</h2>
            <p className="initial-subtitle">
              Discover millions of books from Open Library. Search by title, author, or subject to get started.
            </p>
          </div>
        )}

        {hasSearched && (
          <div className="meta">
            <span>
              {results.length > 0 
                ? `Showing page ${page} of ${totalPages.toLocaleString()} | ${totalFound.toLocaleString()} total results`
                : `No results found for your search`
              }
            </span>
          </div>
        )}

        {!isLoading && hasSearched && <BookList books={results} />}

        {hasSearched && !isLoading && results.length > 0 && (
          <div className="pager">
            <button 
              onClick={onPrev} 
              disabled={!hasPrevPage || isLoading}
              className={!hasPrevPage ? 'disabled' : ''}
            >
              ← Previous
            </button>
            <span className="page-info">
              Page {page} of {totalPages.toLocaleString()}
            </span>
            <button 
              onClick={onNext} 
              disabled={!hasNextPage || isLoading}
              className={!hasNextPage ? 'disabled' : ''}
            >
              Next →
            </button>
          </div>
        )}
      </div>

      <footer className="footer">
        <small>
          Data from Open Library. Covers © their respective owners.
        </small>
      </footer>
    </div>
  );
}

export default App;
```

### 9.2 Replace `src/App.css`

```css
/* Intentionally left minimal; most styles live in index.css */
```

## 🎨 Step 10: Add Remaining CSS

Add these remaining styles to your `index.css`:

```css
/* Header styles */
.header {
  margin-bottom: 32px;
  text-align: center;
}

.header-top {
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  margin-bottom: 8px;
  width: 100%;
  max-width: 100%;
}

.header-top .theme-toggle {
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
}

.header h1 {
  margin: 0;
  font-size: clamp(2rem, 6vw, 4rem);
  font-weight: 800;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 30px var(--glow);
  letter-spacing: -0.02em;
  position: relative;
}

.header h1::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 120%;
  height: 120%;
  background: radial-gradient(ellipse at center, var(--glow) 0%, transparent 70%);
  z-index: -1;
  border-radius: 50%;
  filter: blur(20px);
  opacity: 0.6;
}

.subtitle {
  margin: 0;
  color: var(--muted);
  font-size: clamp(1rem, 2.5vw, 1.125rem);
  font-weight: 500;
  opacity: 0.9;
}

/* Initial state styles */
.initial-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: clamp(40px, 8vh, 80px) 24px;
  min-height: clamp(300px, 50vh, 400px);
}

.initial-icon {
  font-size: clamp(3rem, 8vw, 5rem);
  margin-bottom: 24px;
  opacity: 0.6;
  animation: float 3s ease-in-out infinite;
}

.initial-message {
  font-size: clamp(1.25rem, 4vw, 1.75rem);
  font-weight: 600;
  color: var(--text);
  margin: 0 0 12px 0;
}

.initial-subtitle {
  font-size: clamp(0.875rem, 3vw, 1.125rem);
  color: var(--muted);
  margin: 0;
  opacity: 0.8;
  max-width: 500px;
  line-height: 1.5;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* Meta and pagination styles */
.meta {
  margin: 12px 2px 16px;
  color: var(--muted);
  text-align: center;
  font-weight: 500;
  font-size: 14px;
}

.pager {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin: 18px 0 8px;
}

.pager button {
  padding: 10px 16px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--search-bg);
  color: var(--text);
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
}

.pager button:hover:not(:disabled) {
  background: var(--accent);
  color: white;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px var(--glow);
}

.pager button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.page-info {
  font-weight: 600;
  color: var(--accent);
  font-size: 14px;
}

/* Loading and error styles */
.loading {
  margin: 24px 2px;
  text-align: center;
  font-size: 16px;
  font-weight: 500;
  color: var(--accent);
  position: relative;
}

.loading::after {
  content: '';
  display: inline-block;
  width: 20px;
  height: 20px;
  margin-left: 10px;
  border: 3px solid var(--muted);
  border-top: 3px solid var(--accent);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error {
  margin: 12px 2px;
  padding: 12px 16px;
  border: 1px solid rgba(239, 68, 68, 0.35);
  background: rgba(239, 68, 68, 0.08);
  color: #fecaca;
  border-radius: 12px;
  font-weight: 500;
  text-align: center;
}

/* Footer styles */
.footer {
  margin-top: auto;
  padding: 24px 16px;
  color: var(--muted);
  text-align: center;
  border-top: 1px solid var(--border);
  background: var(--search-bg);
  backdrop-filter: blur(10px);
  width: 100%;
  box-sizing: border-box;
}

/* Mobile responsive styles */
@media (max-width: 768px) {
  .container {
    padding: 16px 12px 0;
  }
  
  .header {
    margin-bottom: 24px;
  }
  
  .header-top {
    justify-content: space-between;
    align-items: center;
    padding: 0;
    margin: 0 0 8px 0;
  }
  
  .header-top .theme-toggle {
    position: static;
    transform: none;
    flex-shrink: 0;
  }
  
  .header-top h1 {
    text-align: left;
    flex: 1;
    margin-right: 16px;
  }
  
  .footer {
    padding: 16px 12px;
  }
  
  .cardBody {
    padding: 16px;
  }
  
  .thumb {
    height: 240px;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 12px 8px 0;
  }
  
  .header {
    margin-bottom: 20px;
  }
  
  .header-top h1 {
    text-align: left;
    flex: 1;
    margin-right: 12px;
    font-size: clamp(1.5rem, 6vw, 2rem) !important;
  }
  
  .footer {
    padding: 12px 8px;
    font-size: 12px;
  }
  
  .cardBody {
    padding: 14px;
  }
  
  .cardTitle {
    font-size: 16px;
  }
  
  .thumb {
    height: 200px;
  }
  
  .initial-state {
    padding: 32px 16px;
    min-height: 250px;
  }
  
  .empty-state {
    padding: 24px 16px;
  }
}
```

## 🚀 Step 11: Testing and Running

### 11.1 Start the Development Server
```bash
npm start
```

### 11.2 Test Features
1. **Theme Toggle**: Click the sun/moon toggle to switch themes
2. **Search**: Try searching for books by title, author, or subject
3. **Pagination**: Navigate through search results
4. **Responsive**: Test on different screen sizes
5. **Error Handling**: Try searching with no results

### 11.3 Build for Production
```bash
npm run build
```

## 🎯 Key Features Implemented

✅ **Modern React Architecture**
- Functional components with hooks
- Context API for theme management
- Clean component separation

✅ **Beautiful UI/UX**
- Dark/light theme toggle
- Smooth animations and transitions
- Responsive grid layout
- Loading states and error handling

✅ **API Integration**
- Open Library Search API
- Image loading with fallbacks
- Pagination support
- Multiple search fields

✅ **Responsive Design**
- Mobile-first approach
- Flexible grid system
- Adaptive typography
- Touch-friendly interactions

## 🔧 Customization Options

### Colors and Themes
Modify CSS variables in `index.css` to customize colors:
```css
:root {
  --accent: #your-color;
  --accent-2: #your-secondary-color;
}
```

### Add New Search Fields
1. Update search state in `App.js`
2. Add input field in `SearchBar.js`
3. Include parameter in API call

### Styling Modifications
- Card hover effects in `.card:hover`
- Animation timings in transition properties
- Grid responsiveness in `@media` queries

## 📝 Next Steps

- Add book details modal
- Implement favorites/bookmarks
- Add search history
- Include more book metadata
- Add keyboard shortcuts
- Implement infinite scroll

## 🐛 Common Issues & Solutions

**1. API CORS Issues**
- Open Library API supports CORS, but if you encounter issues, check network tab

**2. Images Not Loading**
- Book covers have fallback handling built-in

**3. Theme Not Persisting**
- Theme is saved to localStorage automatically

**4. Mobile Scrolling Issues**
- Search bar switches to static positioning on mobile

## 🎉 Congratulations!

You've built a complete, modern book search application with:
- Professional-grade UI/UX
- Full responsiveness
- Dark/light themes
- Smooth animations
- Working pagination
- Error handling

This project demonstrates React best practices, modern CSS techniques, and API integration skills that are valuable for any frontend developer role.
