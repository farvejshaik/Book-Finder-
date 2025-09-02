import React, { useState } from 'react';

const BookCard = ({ book, onCardClick }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const handleCardClick = (e) => {
    // Don't open modal if clicking on a link
    if (e.target.tagName === 'A') return;
    if (onCardClick) onCardClick(book);
  };

  const openLibraryUrl = book.key ? `https://openlibrary.org${book.key}` : null;

  return (
    <div className="card" onClick={handleCardClick}>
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
        <div
          className="thumb no-cover"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px'
          }}
        >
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
