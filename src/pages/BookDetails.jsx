import React, { useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import BookMetadata from '../components/bookDetails/BookMetadata'
import AvailabilityCard from '../components/bookDetails/AvailabilityCard'
import ReviewsList from '../components/bookDetails/ReviewsList'
import Button from '../components/ui/Button'

export default function BookDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { books, addToCart, toggleWishlist, wishlist, isInCart, reservations } = useStore()
  const book = books.find((b) => b.id === id)

  // Get borrowed copies for this book
  const borrowedCopies = useMemo(() => {
    if (!book) return []
    return reservations
      .filter(r => r.status === 'picked-up')
      .flatMap(r => r.items)
      .filter(item => item.bookId === book.id && item.status === 'borrowed')
  }, [book, reservations])

  if (!book) return <div className="page"><h2>Book not found</h2></div>

  const inWishlist = wishlist.includes(book.id)
  const inCart = isInCart(book.id)
  const isUnavailable = book.copies <= 0

  const handleReserve = () => {
    const res = addToCart(book.id)
    if (res?.success === false && res.message) {
      alert(res.message)
    } else if (res?.alreadyInCart) {
      navigate('/cart')
    }
  }

  return (
    <div className="page book-details">
      <div className="details-inner">
        <div className="cover-large">
          <img src={book.cover || '/placeholder-book.png'} alt={book.title} />
        </div>
        <div className="info">
          <h2>{book.title}</h2>
          <p className="author">{book.author}</p>
          
          <BookMetadata book={book} />
          <AvailabilityCard book={book} borrowedCopies={borrowedCopies} />

          <p className="description">{book.description}</p>
          
          <div className="detail-actions">
            {inCart ? (
              <Button onClick={() => navigate('/cart')} variant="in-cart">
                In Cart ✓
              </Button>
            ) : (
              <Button onClick={handleReserve} variant="primary" disabled={isUnavailable}>
                {isUnavailable ? 'Unavailable' : 'Reserve Book'}
              </Button>
            )}
            <Button onClick={() => toggleWishlist(book.id)} variant="secondary">
              {inWishlist ? '❤️ In Wishlist' : '🤍 Add to Wishlist'}
            </Button>
          </div>
        </div>
      </div>

      <ReviewsList reviews={book.reviews} />
    </div>
  )
}
