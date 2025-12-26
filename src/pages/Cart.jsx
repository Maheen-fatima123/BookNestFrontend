import React, { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import CartItem from '../components/cart/CartItem'
import CartSummary from '../components/cart/CartSummary'
import EmptyState from '../components/dashboard/EmptyState'
import Button from '../components/ui/Button'

export default function Cart() {
  const { cart, books, removeFromCart, updateCartQuantity } = useStore()
  const navigate = useNavigate()

  const items = useMemo(() => 
    cart.map(c => ({ ...c, book: books.find(b => b.id === c.bookId) })),
    [cart, books]
  )

  const totalBooks = useMemo(() => 
    items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  )

  const handleQuantityChange = (bookId, change) => {
    const item = cart.find(c => c.bookId === bookId)
    if (!item) return
    
    const newQuantity = item.quantity + change
    
    if (change > 0) {
      const otherBooksTotal = totalBooks - item.quantity
      if (otherBooksTotal + newQuantity > 5) {
        alert('You cannot reserve more than 5 books at a time.')
        return
      }
    }
    
    updateCartQuantity(bookId, newQuantity)
  }

  return (
    <div className="page cart-page">
      <div className="cart-header">
        <h2>Your Reservation Cart</h2>
        {items.length > 0 && (
          <div className='book-count-indicator'>
            {totalBooks} / 5 books
          </div>
        )}
      </div>
      {items.length === 0 ? (
        <EmptyState
          icon={<span style={{color: 'white'}}>🛒</span>}
          title="Your cart is empty"
          description="Start exploring our collection and add books to your cart!"
          action={<Button variant="primary" onClick={() => navigate('/')}>Browse Books</Button>}
        />
      ) : (
        <div className="cart-list">
          {items.map(it => (
            <CartItem 
              key={it.bookId}
              item={it}
              book={it.book}
              onQuantityChange={handleQuantityChange}
              onRemove={removeFromCart}
            />
          ))}
          <CartSummary totalBooks={totalBooks} totalTitles={items.length} />
          <div className="cart-actions">
            <Button variant="secondary" onClick={() => navigate('/')}>Continue Browsing</Button>
            <Button variant="primary" onClick={() => navigate('/checkout')}>
              Proceed to Checkout
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
