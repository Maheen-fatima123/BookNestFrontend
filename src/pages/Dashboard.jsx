import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { format } from 'date-fns'
import BorrowedBookItem from '../components/dashboard/BorrowedBookItem'
import PendingBookItem from '../components/dashboard/PendingBookItem'
import WishlistCard from '../components/dashboard/WishlistCard'
import EmptyState from '../components/dashboard/EmptyState'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'

export default function Dashboard() {
  const navigate = useNavigate()
  const { reservations, wishlist, books, cancelReservation, extendBorrowing } = useStore()
  const [activeTab, setActiveTab] = useState('borrowed')

  const borrowedBooks = useMemo(() => reservations.filter(r => r.status === 'picked-up'), [reservations])
  const pendingReservations = useMemo(() => reservations.filter(r => r.status === 'pending'), [reservations])

  const handleExtend = (reservationId, bookId) => {
    const res = extendBorrowing(reservationId, bookId)
    if (res?.message) alert(res.message)
  }

  const handleCancel = (reservationId) => {
    if (confirm('Are you sure you want to cancel this reservation?')) {
      const res = cancelReservation(reservationId)
      if (res?.message) alert(res.message)
    }
  }

  const tabs = [
    { id: 'borrowed', label: 'Currently Borrowed' },
    { id: 'pending', label: 'Pending Reservations' },
    { id: 'history', label: 'History' },
    { id: 'wishlist', label: 'Wishlist' }
  ]

  return (
    <div className="page dashboard-page">
      <div className="dashboard-header">
        <h1>My Dashboard</h1>
      </div>

      <div className="dashboard-tabs">
        {tabs.map(tab => (
          <button 
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="dashboard-content">
        {activeTab === 'borrowed' && (
          <section className="dashboard-section">
            {borrowedBooks.length === 0 ? (
              <EmptyState
                icon={<span style={{color: 'white'}}>📚</span>}
                title="No books borrowed yet"
                description="Start exploring our collection and borrow your first book!"
                action={<Button variant="primary" onClick={() => navigate('/')}>Browse Books</Button>}
              />
            ) : (
              <div className="books-list">
                {borrowedBooks.map(r => (
                  <div key={r.id} className="reservation-card">
                    <div className="reservation-header">
                      <div className="reservation-info">
                        <h3>{r.user.name}</h3>
                        <p className="reservation-meta">Picked up: {format(new Date(r.pickedAt), 'MMM dd, yyyy')}</p>
                      </div>
                      <Badge variant="borrowed" className="status-badge status-borrowed">Borrowed</Badge>
                    </div>
                    <div className="borrowed-items">
                      {r.items.map(it => (
                        <BorrowedBookItem
                          key={it.bookId}
                          book={books.find(b => b.id === it.bookId)}
                          item={it}
                          onExtend={() => handleExtend(r.id, it.bookId)}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'pending' && (
          <section className="dashboard-section">
            {pendingReservations.length === 0 ? (
              <EmptyState
                icon={<span style={{color: 'white'}}>⏳</span>}
                title="No pending reservations"
                description="Reserve books to pick them up later"
              />
            ) : (
              <div className="books-list">
                {pendingReservations.map(r => (
                  <div key={r.id} className="reservation-card">
                    <div className="reservation-header">
                      <div className="reservation-info">
                        <h3>{r.user.name}</h3>
                        <p className="reservation-meta">Reserved: {format(new Date(r.createdAt), 'MMM dd, yyyy')}</p>
                      </div>
                      <Badge variant="pending" className="status-badge status-pending">Pending Pickup</Badge>
                    </div>
                    <div className="pending-items">
                      {r.items.map(it => (
                        <PendingBookItem
                          key={it.bookId}
                          book={books.find(b => b.id === it.bookId)}
                          item={it}
                          pickupDate={it.pickupDate}
                        />
                      ))}
                    </div>
                    <div className="reservation-actions">
                      <Button variant="cancel" onClick={() => handleCancel(r.id)}>Cancel Reservation</Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'history' && (
          <section className="dashboard-section">
            {reservations.length === 0 ? (
              <EmptyState
                icon={<span style={{color: 'white'}}>📋</span>}
                title="No reservation history"
                description="Your reservation history will appear here"
              />
            ) : (
              <div className="history-list">
                {reservations.map(r => (
                  <div key={r.id} className="history-card">
                    <div className="history-header">
                      <div>
                        <h4>{r.user.name}</h4>
                        <p className="history-date">{format(new Date(r.createdAt), 'MMM dd, yyyy')}</p>
                      </div>
                      <Badge variant={r.status === 'pending' ? 'pending' : 'borrowed'} className={`status-badge status-${r.status}`}>
                        {r.status === 'pending' ? 'Pending' : r.status === 'picked-up' ? 'Active' : r.status}
                      </Badge>
                    </div>
                    <div className="history-books">
                      {r.items.map(it => {
                        const book = books.find(b => b.id === it.bookId)
                        const quantity = it.quantity || 1
                        return (
                          <div key={it.bookId} className="history-book">
                            • {book?.title}
                            {quantity > 1 && <span className="history-quantity"> (×{quantity})</span>}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'wishlist' && (
          <section className="dashboard-section">
            {wishlist.length === 0 ? (
              <EmptyState
                icon={<span style={{color: 'white'}}>❤️</span>}
                title="Your wishlist is empty"
                description="Add books to your wishlist to save them for later"
                action={<Button variant="primary" onClick={() => navigate('/')}>Browse Books</Button>}
              />
            ) : (
              <div className="wishlist-grid">
                {wishlist.map(id => {
                  const book = books.find(x => x.id === id)
                  if (!book) return null
                  return <WishlistCard key={id} book={book} onViewDetails={() => navigate(`/books/${book.id}`)} />
                })}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  )
}
