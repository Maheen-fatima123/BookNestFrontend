import React from 'react'
import QuantityControl from './QuantityControl'
import Button from '../ui/Button'

// Displays a single book in the cart with quantity controls
export default function CartItem({ item, book, onQuantityChange, onRemove }) {
  return (
    <div className="cart-item">
      <div className="cart-left">
        <img src={book?.cover} alt={book?.title} className="cart-book-cover" />
        <div className="cart-book-info">
          <h4>{book?.title}</h4>
          <p className="cart-author">{book?.author}</p>
          <p className="cart-genre">{book?.genre}</p>
          <div className="cart-status-row">
            <span className={`availability-badge ${book?.availability?.toLowerCase() || 'available'}`}>
              {book?.availability || 'Available'}
            </span>
            <span className="cart-copies">
              {book?.copies} {book?.copies === 1 ? 'copy' : 'copies'} available
            </span>
          </div>
        </div>
      </div>
      
      <div className="cart-right">
        <QuantityControl 
          quantity={item.quantity}
          maxQuantity={Math.min(book?.copies || 0, 5)}
          onIncrease={() => onQuantityChange(item.bookId, 1)}
          onDecrease={() => onQuantityChange(item.bookId, -1)}
        />
        <Button variant="remove" onClick={() => onRemove(item.bookId)}>
          Remove
        </Button>
      </div>
    </div>
  )
}

