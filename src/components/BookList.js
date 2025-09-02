import React from 'react';
import BookCard from './BookCard';

const BookList = ({ books, onCardClick }) => {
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
        <BookCard key={book.key || index} book={book} onCardClick={onCardClick} />
      ))}
    </div>
  );
};

export default BookList;
