import React from 'react'
import { format } from 'date-fns'

// Shows book availability: copies available, borrowed count, and return dates
export default function AvailabilityCard({ book, borrowedCopies }) {
  const hasBorrowed = borrowedCopies.length > 0
  
  return (
    <div className="availability-section">
      <div className="availability-box">
        <h4>Availability</h4>
        
        <p className="copies-info">
          {book.copies} {book.copies === 1 ? 'copy' : 'copies'} available
        </p>
        
        {hasBorrowed && (
          <div className="borrowed-info">
            <p className="borrowed-count">
              {borrowedCopies.length} currently borrowed
            </p>
            
            <div className="return-dates">
              <strong>Expected Return Dates:</strong>
              <ul>
                {borrowedCopies.slice(0, 3).map((item, idx) => (
                  <li key={idx}>{format(new Date(item.dueDate), 'MMM dd, yyyy')}</li>
                ))}
                {borrowedCopies.length > 3 && <li>+ {borrowedCopies.length - 3} more...</li>}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
