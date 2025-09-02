import React, { useEffect, useMemo, useState } from 'react';

// Helper to build larger cover URL
const getLargeCoverUrl = (doc) => {
  if (doc.cover_i) return `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg`;
  if (doc.isbn && doc.isbn.length > 0) return `https://covers.openlibrary.org/b/isbn/${doc.isbn[0]}-L.jpg`;
  return null;
};

// Build Amazon search URL
const getAmazonUrl = (title, author, isbn) => {
  if (isbn && isbn.length) {
    return `https://www.amazon.com/s?k=${encodeURIComponent(isbn[0])}`;
  }
  const query = [title, author].filter(Boolean).join(' ');
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}`;
};

const BookModal = ({ book, onClose }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const openLibraryUrl = useMemo(() => (book?.key ? `https://openlibrary.org${book.key}` : null), [book]);

  useEffect(() => {
    let active = true;
    const fetchDetails = async () => {
      if (!book?.key) return;
      setLoading(true);
      setError('');
      try {
        // Fetch work details (book.key is usually like /works/OLxxxW or /books/OLxxxM)
        const res = await fetch(`https://openlibrary.org${book.key}.json`);
        if (!res.ok) throw new Error(`Failed to load details: ${res.status}`);
        const data = await res.json();

        // Optionally fetch author names if only keys exist
        let authorNames = book.author || '';
        if (!authorNames && data?.authors?.length) {
          try {
            const names = await Promise.all(
              data.authors.slice(0, 2).map(async (a) => {
                if (!a?.author?.key) return '';
                const ar = await fetch(`https://openlibrary.org${a.author.key}.json`);
                if (!ar.ok) return '';
                const aj = await ar.json();
                return aj.name || '';
              })
            );
            authorNames = names.filter(Boolean).join(', ');
          } catch (e) {
            // ignore author errors
          }
        }

        const description = typeof data.description === 'string'
          ? data.description
          : data.description?.value || '';

        const subjects = data.subjects || book.subjects || [];
        const cover = getLargeCoverUrl(book) || (data.covers?.length ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg` : null);

        const enriched = {
          title: data.title || book.title,
          description: description || 'No description available.',
          authors: authorNames || 'Unknown',
          first_publish_year: data.first_publish_date || book.year || '—',
          subjects: subjects.slice(0, 10),
          cover,
          isbn: data.isbn_10 || data.isbn_13 || book.isbn,
        };
        if (active) setDetails(enriched);
      } catch (e) {
        if (active) setError(e.message || 'Failed to load details');
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchDetails();
    return () => { active = false; };
  }, [book]);

  // Handle keyboard events
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!book) return null;

  const marketplaceUrl = getAmazonUrl(details?.title || book.title, details?.authors || book.author, details?.isbn);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <button className="modal-close" onClick={onClose} aria-label="Close details">×</button>
        <div className="modal-body">
          <div className="modal-media">
            {details?.cover ? (
              <img src={details.cover} alt={`Cover of ${details.title}`} />
            ) : (
              <div className="modal-cover-fallback">No Cover</div>
            )}
          </div>
          <div className="modal-content">
            <h2 className="modal-title">{details?.title || book.title}</h2>
            <div className="modal-meta">
              <span>by {details?.authors || book.author || 'Unknown'}</span>
              <span>• First published: {details?.first_publish_year || '—'}</span>
            </div>
            {loading ? (
              <p className="modal-loading">Loading description…</p>
            ) : error ? (
              <p className="modal-error">{error}</p>
            ) : (
              <p className="modal-description">{details?.description}</p>
            )}

            {details?.subjects?.length ? (
              <div className="modal-tags">
                {details.subjects.map((s, i) => (
                  <span key={i} className="tag">{s}</span>
                ))}
              </div>
            ) : null}

            <div className="modal-actions">
              {openLibraryUrl && (
                <a href={openLibraryUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  View on Open Library
                </a>
              )}
              <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                Search on Amazon
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookModal;
