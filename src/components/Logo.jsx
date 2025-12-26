import React from 'react'
import { Link } from 'react-router-dom'
import logoImage from '../assets/logo.png'

const sizes = {
  small: { icon: 32, text: '1.1rem' },
  medium: { icon: 40, text: '1.4rem' },
  large: { icon: 56, text: '2rem' }
}

export default function Logo({ size = 'medium' }) {
  const s = sizes[size]

  return (
    <Link to="/" className="logo-link" aria-label="BookNest Home">
      <div className="logo-container">
        <img 
          src={logoImage} 
          alt="BookNest Logo" 
          width={s.icon} 
          height={s.icon} 
          className="logo-icon"
        />
        <div className="logo-text-container">
          <span className="logo-text" style={{ fontSize: s.text }}>
            Book<span className="logo-accent">Nest</span>
          </span>
        </div>
      </div>
    </Link>
  )
}
