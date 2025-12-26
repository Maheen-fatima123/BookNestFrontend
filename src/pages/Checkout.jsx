import React, { useState, useMemo, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { differenceInCalendarDays, parseISO, formatISO } from 'date-fns'
import CheckoutItem from '../components/checkout/CheckoutItem'
import UserInfoForm from '../components/checkout/UserInfoForm'
import EmptyState from '../components/dashboard/EmptyState'
import Button from '../components/ui/Button'

export default function Checkout() {
  const { cart, books, removeFromCart, confirmReservation } = useStore()
  const navigate = useNavigate()
  const [terms, setTerms] = useState(false)
  const [userInfo, setUserInfo] = useState({ name: '', email: '', membershipId: '' })
  const [itemsInfo, setItemsInfo] = useState(() => cart.map(() => ({ pickupDate: '', duration: 7 })))
  const [error, setError] = useState('')

  const totalBooks = useMemo(() => cart.reduce((sum, c) => sum + (c.quantity || 1), 0), [cart])

  const updateItem = useCallback((idx, field, value) => {
    setItemsInfo(s => s.map((it, i) => i === idx ? { ...it, [field]: value } : it))
  }, [])

  const handleConfirm = useCallback(async (e) => {
    e.preventDefault()
    setError('')
    if (!terms) return setError('You must accept terms')
    if (!userInfo.name || !userInfo.email) return setError('Enter your name and email')
    if (!userInfo.membershipId) return setError('Membership ID is required')
    if (cart.length === 0) return setError('Cart is empty')
    if (totalBooks > 5) return setError('You cannot reserve more than 5 books at a time. Please reduce quantities in your cart.')
    
    const now = new Date()
    for (let i = 0; i < cart.length; i++) {
      const it = itemsInfo[i]
      if (!it.pickupDate) return setError('Pickup date required for each book')
      const pd = parseISO(it.pickupDate)
      if (![7,14,21].includes(Number(it.duration))) return setError('Invalid duration')
    }

    const items = cart.map((c, idx) => ({ 
      bookId: c.bookId, 
      quantity: c.quantity || 1,
      pickupDate: formatISO(parseISO(itemsInfo[idx].pickupDate)), 
      duration: Number(itemsInfo[idx].duration) 
    }))
    const reservationId = await confirmReservation({ items, user: userInfo, termsAccepted: true })
    navigate(`/confirmation/${reservationId}`)
  }, [terms, userInfo, cart, itemsInfo, totalBooks, confirmReservation, navigate])

  return (
    <div className="page checkout-page">
      <h2>Checkout & Reservation</h2>
      {cart.length === 0 ? (
        <EmptyState
          icon={<span style={{color: 'white'}}>🛒</span>}
          title="Your reservation cart is empty"
          description="Add books to your cart before checking out"
          action={<Button variant="primary" onClick={() => navigate('/')}>Browse Books</Button>}
        />
      ) : (
        <form onSubmit={handleConfirm} className="checkout-form">
          <section className="checkout-summary-header">
            <h3>Reservation Summary</h3>
            <p className="total-books-info">
              Total Books: <strong>{totalBooks}</strong> 
              {totalBooks > 5 && <span className="warning-text"> (Maximum 5 allowed)</span>}
            </p>
            <div className="late-policy-box">
              <h4>🚨 Late Return Policy</h4>
              <p><strong>$2 per day per book</strong> for late returns</p>
              <p>Please ensure you return books by the due date to avoid fines.</p>
            </div>
          </section>

          <section className="cart-items">
            <h3>Books to Reserve</h3>
            {cart.map((c, idx) => {
              const book = books.find(b => b.id === c.bookId)
              return (
                <CheckoutItem
                  key={c.bookId}
                  cartItem={c}
                  book={book}
                  itemInfo={itemsInfo[idx]}
                  onUpdateItem={updateItem}
                  onRemove={removeFromCart}
                  index={idx}
                />
              )
            })}
          </section>

          <UserInfoForm userInfo={userInfo} onChange={setUserInfo} />

          <section className="terms">
            <label>
              <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} /> 
              I accept the terms and late fine policy ($2 per day per book)
            </label>
          </section>

          {error && <p className="error">{error}</p>}
          <div className="checkout-actions">
            <Button type="submit" variant="primary">
              Confirm Reservation ({cart.length} {cart.length === 1 ? 'book' : 'books'})
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}
