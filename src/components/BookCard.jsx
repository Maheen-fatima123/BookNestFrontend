import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

export default function BookCard({ book, onAdd }) {
  const { isInCart } = useStore()
  const navigate = useNavigate()
  const inCart = isInCart(book.id)

  const handleAction = () => {
    if (inCart) return navigate('/cart')
    const res = onAdd?.(book.id)
    if (res?.success === false && res?.message) alert(res.message)
    else if (res?.alreadyInCart) navigate('/cart')
  }

  return (
    <article className="book-card" aria-labelledby={`title-${book.id}`}> 
      <div className="card-top">
        <div className="cover">
          <img src={book.cover || ''} alt={`${book.title} cover`} loading="lazy" />
        </div>
      </div>
      <div className="card-body">
        <h3 id={`title-${book.id}`}>{book.title}</h3>
        <div className="meta-row">
          <span className="author">{book.author}</span>
          <span className="genre">{book.genre}</span>
        </div>
        <div className="meta-row single-line-info">
          <span className="rating">⭐ {book.rating}</span>
          <span className={`availability-badge ${book.availability?.toLowerCase() || 'available'}`}>
            {book.availability || 'Available'}
          </span>
          <span className="copies-info">{book.copies} {book.copies === 1 ? 'copy' : 'copies'}</span>
        </div>
        <div className="card-actions">
          <Link to={`/books/${book.id}`} className="btn-secondary">Details</Link>
          <button onClick={handleAction} className={inCart ? 'btn-in-cart' : 'btn-primary'} disabled={!inCart && book.copies <= 0}>
            {inCart ? 'In Cart ✓' : (book.copies <= 0 ? 'Unavailable' : 'Reserve')}
          </button>
        </div>
      </div>
    </article>
  )
}
