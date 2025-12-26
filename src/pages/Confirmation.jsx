import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { format } from 'date-fns'
import Button from '../components/ui/Button'

export default function Confirmation() {
  const { reservationId } = useParams()
  const navigate = useNavigate()
  const { reservations, pickupReservation, books } = useStore()
  const res = reservations.find(r => r.id === reservationId)

  if (!res) return <div className="page"><h2>Reservation not found</h2></div>

  const totalBooks = res.items.reduce((sum, it) => sum + (it.quantity || 1), 0)

  const handlePickup = () => {
    const result = pickupReservation(res.id)
    if (result?.message) alert(result.message)
    navigate('/dashboard')
  }

  return (
    <div className="page confirmation-page">
      <h2>Reservation Confirmed!</h2>
      <p>Reservation ID: <strong>{res.id}</strong></p>
      <p>Total Books: <strong>{totalBooks}</strong></p>

      <div className="reserved-books">
        <h3>Reserved Books</h3>
        {res.items.map(it => {
          const book = books.find(b => b.id === it.bookId)
          const quantity = it.quantity || 1
          return (
            <div key={it.bookId} className="reserved-book-item">
              <p>{book?.title || it.bookId} × {quantity}</p>
              <div className="book-dates">
                <div className="date-info">
                  <span className="date-label">📅 Pickup Date:</span>
                  <span className="date-value">{format(new Date(it.pickupDate), 'MMM dd, yyyy')}</span>
                </div>
                <div className="date-info">
                  <span className="date-label">🗓️ Due Date:</span>
                  <span className="date-value">{format(new Date(it.dueDate), 'MMM dd, yyyy')}</span>
                </div>
                <div className="date-info">
                  <span className="date-label">⏱️ Duration:</span>
                  <span className="date-value">{it.duration} days</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="confirmation-actions">
        {res.status === 'pending' && (
          <Button variant="primary" onClick={handlePickup}>
            Mark as Picked Up (Simulate Pickup)
          </Button>
        )}
        <Button variant="secondary" onClick={() => navigate('/dashboard')}>
          Go to Dashboard
        </Button>
      </div>

      <div className="confirmation-footer">
        <p>✉️ A confirmation email has been sent to <strong>{res.user.email}</strong></p>
      </div>
    </div>
  )
}
