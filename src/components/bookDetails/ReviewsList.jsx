import React from 'react'

// Displays user reviews or "No reviews yet" message
function ReviewsList({ reviews }) {
  return (
    <section className="reviews">
      <h3>User Reviews</h3>
      {reviews && reviews.length > 0 ? (
        reviews.map((r, idx) => (
          <div key={idx} className="review">
            <strong>{r.user}</strong> — ☆ {r.rating}
            <p>{r.comment}</p>
          </div>
        ))
      ) : (
        <p>No reviews yet.</p>
      )}
    </section>
  )
}

export default React.memo(ReviewsList)
