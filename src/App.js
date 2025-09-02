import React, { useEffect, useMemo, useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import BookList from './components/BookList';
import ThemeToggle from './components/ThemeToggle';
import BookModal from './components/BookModal';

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
  const [selectedBook, setSelectedBook] = useState(null);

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

  useEffect(() => {
    // Optionally perform an initial search for a popular query
    // fetchBooks();
  }, []);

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

        {!isLoading && hasSearched && <BookList books={results} onCardClick={setSelectedBook} />}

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
        <small className="footer-credit">
          Made by FarvejShaik
        </small>
      </footer>
      
      {selectedBook && (
        <BookModal 
          book={selectedBook} 
          onClose={() => setSelectedBook(null)} 
        />
      )}
    </div>
  );
}

export default App;
