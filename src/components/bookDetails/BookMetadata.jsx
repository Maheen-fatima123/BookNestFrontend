import React from 'react'

// Displays book metadata: genre, ISBN, publisher, pages, and rating
function BookMetadata({ book }) {
  return (
    <div className="book-meta">
      <p><strong>Genre:</strong> {book.genre}</p>
      <p><strong>ISBN:</strong> {book.isbn}</p>
      <p><strong>Publisher:</strong> {book.publisher} ({book.year})</p>
      <p><strong>Pages:</strong> {book.pages}</p>
      <p><strong>Rating:</strong> ☆ {book.rating}</p>
    </div>
  )
}

export default React.memo(BookMetadata)
