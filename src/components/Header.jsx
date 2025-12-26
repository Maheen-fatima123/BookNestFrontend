import React from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import Logo from './Logo'

export default function Header() {
  const { cart, wishlist, toggleTheme, theme } = useStore()

  return (
    <header className="app-header" role="banner">
      <div className="header-inner">
        <Logo size="small" />
        <nav aria-label="Main navigation">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/cart" aria-label={`Cart with ${cart.length} items`}>
            <span className="cart-icon">🛒</span> Cart ({cart.length})
          </Link>
        </nav>
        <div className="header-actions">
          <button onClick={toggleTheme} aria-label="Toggle theme" title="Toggle theme" className="theme-toggle">
            {theme === 'light' ? '◐' : '◑'}
          </button>
        </div>
      </div>
    </header>
  )
}
