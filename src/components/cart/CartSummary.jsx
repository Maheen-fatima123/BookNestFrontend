import React from 'react'

// Shows cart statistics: total books and unique titles
export default function CartSummary({ totalBooks, totalTitles }) {
  return (
    <div className="cart-summary">
      <div className="summary-row">
        <span>Total Books:</span>
        <strong>{totalBooks}</strong>
      </div>
      <div className="summary-row">
        <span>Total Items:</span>
        <strong>{totalTitles} {totalTitles === 1 ? 'title' : 'titles'}</strong>
      </div>
    </div>
  )
}
