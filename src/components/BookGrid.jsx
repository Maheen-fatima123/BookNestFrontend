import React from 'react'
import BookCard from './BookCard'
import { useStore } from '../context/StoreContext'

export default function BookGrid({ books: filteredBooks }) {
  const { books: allBooks, addToCart } = useStore()
  const displayBooks = filteredBooks ? filteredBooks.map(fb => allBooks.find(b => b.id === fb.id) || fb) : allBooks

  if (displayBooks.length === 0) {
    return (
      <div className="no-results">
        <h3>No books found</h3>
        <p>Try adjusting your search or filter criteria</p>
      </div>
    )
  }

  return (
    <div className="book-grid">
      {displayBooks.map(book => <BookCard key={book.id} book={book} onAdd={addToCart}/>)}
    </div>
  )
}
