import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button'

export default function WishlistCard({ book }) {
  const navigate = useNavigate()

  return (
    <div className="wishlist-card">
      <img src={book.cover} alt={book.title} className="wishlist-cover"/>
      <div className="wishlist-info">
        <h4>{book.title}</h4>
        <p className="wishlist-author">{book.author}</p>
        <p className="wishlist-availability">{book.copies} {book.copies === 1 ? 'copy' : 'copies'} available</p>
        <Button variant="primary" onClick={() => navigate(`/books/${book.id}`)}>View Details</Button>
      </div>
    </div>
  )
}
