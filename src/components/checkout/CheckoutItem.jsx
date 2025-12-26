import React from 'react'
import { parseISO } from 'date-fns'
import Button from '../ui/Button'
import Badge from '../ui/Badge'

export default function CheckoutItem({ cartItem, book, itemInfo, onUpdateItem, onRemove, index }) {
  const quantity = cartItem.quantity || 1
  
  let liveDue = ''
  try {
    if (itemInfo?.pickupDate) {
      const pd = parseISO(itemInfo.pickupDate)
      const d = new Date(pd)
      d.setDate(d.getDate() + Number(itemInfo.duration || 7))
      liveDue = d.toLocaleDateString()
    }
  } catch (e) {}

  return (
    <div className="cart-item">
      <div className="cart-left">
        <h3>{book.title}</h3>
        <p>{book.author}</p>
        {quantity > 1 && <Badge variant="gradient" className="quantity-badge">Quantity: {quantity}</Badge>}
      </div>
      <div className="cart-right">
        <label htmlFor={`pickup-${index}`}>
          Pickup date
          <input
            id={`pickup-${index}`}
            type="date"
            value={itemInfo?.pickupDate || ''}
            onChange={(e) => onUpdateItem(index, 'pickupDate', e.target.value)}
            required
          />
        </label>
        <label htmlFor={`duration-${index}`}>
          Duration (days)
          <select
            id={`duration-${index}`}
            value={itemInfo?.duration || 7}
            onChange={(e) => onUpdateItem(index, 'duration', e.target.value)}
          >
            <option value={7}>7</option>
            <option value={14}>14</option>
            <option value={21}>21</option>
          </select>
        </label>
        {liveDue && <p className="due-preview">Expected due date: <strong>{liveDue}</strong></p>}
        <Button type="button" variant="remove" onClick={() => onRemove(cartItem.bookId)}>
          Remove
        </Button>
      </div>
    </div>
  )
}
