import React from 'react'
import { format } from 'date-fns'
import Badge from '../ui/Badge'

export default function PendingBookItem({ book, item, pickupDate }) {
  const quantity = item.quantity || 1
  const displayDate = pickupDate || item.pickupDate

  return (
    <div className="pending-book-item">
      <img src={book?.cover} alt={book?.title} className="pending-book-cover"/>
      <div className="pending-book-details">
        <div className="book-title-row">
          <h4>{book?.title}</h4>
          {quantity > 1 && <Badge variant="gradient" className="quantity-badge-dashboard">×{quantity}</Badge>}
        </div>
        <p className="book-author">{book?.author}</p>
        {quantity > 1 && <p className="copies-info-text">📚 {quantity} {quantity === 1 ? 'copy' : 'copies'}</p>}
        <p className="pickup-date">📅 Pickup: {format(new Date(displayDate), 'MMM dd, yyyy')}</p>
      </div>
    </div>
  )
}
