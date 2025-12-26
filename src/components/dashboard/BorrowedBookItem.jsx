import React from 'react'
import { format } from 'date-fns'
import Button from '../ui/Button'
import Badge from '../ui/Badge'

const remainingDays = (dueIso) => Math.ceil((new Date(dueIso) - new Date()) / (1000 * 60 * 60 * 24))

const getDaysClass = (days) => {
  if (days < 0) return 'overdue'
  if (days <= 3) return 'urgent'
  if (days <= 7) return 'warning'
  return 'normal'
}

export default function BorrowedBookItem({ book, item, onExtend }) {
  const days = remainingDays(item.dueDate)
  const daysClass = getDaysClass(days)
  const quantity = item.quantity || 1

  return (
    <div className="borrowed-book-item">
      <img src={book?.cover} alt={book?.title} className="borrowed-book-cover"/>
      <div className="borrowed-book-details">
        <div className="book-title-row">
          <h4>{book?.title}</h4>
          {quantity > 1 && <Badge variant="gradient" className="quantity-badge-dashboard">×{quantity}</Badge>}
        </div>
        <p className="book-author">{book?.author}</p>
        {quantity > 1 && <p className="copies-info-text">📚 {quantity} {quantity === 1 ? 'copy' : 'copies'} borrowed</p>}
        <div className={`due-info ${daysClass}`}>
          <span className="due-label">
            {days < 0 ? '⚠️ Overdue' : days === 0 ? '⏰ Due Today' : `📅 Due in ${days} ${days === 1 ? 'day' : 'days'}`}
          </span>
          <span className="due-date">{format(new Date(item.dueDate), 'MMM dd, yyyy')}</span>
        </div>
        {item.extended && <Badge variant="primary" className="extended-badge">Extended</Badge>}
      </div>
      <div className="borrowed-book-actions">
        {!item.extended && <Button variant="extend" onClick={onExtend} className="btn-extend">Extend 7 Days</Button>}
      </div>
    </div>
  )
}
