import React, { useState, useEffect } from 'react'
import img1 from '../assets/img1.jpg'
import img2 from '../assets/img2.jpg'
import img3 from '../assets/img3.png'

const getCategoryIcon = (category) => {
  const icons = {'All': '📚︎', 'Technology': '💻︎', 'Fiction': '📖︎', 'Science': '🔬︎', 'History': '🏛︎'}
  return icons[category] || '📚︎'
}

const carouselSlides = [
  {
    title: "Experience our New",
    subtitle: "Exclusive Books",
    description: "Discover thousands of books, reserve instantly, and manage your library journey with ease.",
    image: img1
  },
  {
    title: "Explore Diverse",
    subtitle: "Collection",
    description: "From technology to fiction, find your next favorite book in our extensive catalog.",
    image: img2
  },
  {
    title: "Your Reading",
    subtitle: "Journey Starts Here",
    description: "Join thousands of readers and unlock a world of knowledge and imagination.",
    image: img3
  }
]

export default function HeroSection({ onSearch, onCategoryFilter, categories }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextSlide = () => {
    setIsAutoPlaying(false)
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length)
  }

  const prevSlide = () => {
    setIsAutoPlaying(false)
    setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length)
  }

  const goToSlide = (index) => {
    setIsAutoPlaying(false)
    setCurrentSlide(index)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    onSearch(searchTerm)
  }

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    onCategoryFilter(category)
  }

  return (
    <section className="hero-section mt-0">
      <div className="carousel-container">
        <button className="carousel-btn carousel-btn-prev" onClick={prevSlide} aria-label="Previous slide">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </button>
        
        <button className="carousel-btn carousel-btn-next" onClick={nextSlide} aria-label="Next slide">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>

        <div className="carousel-slides">
          {carouselSlides.map((slide, index) => (
            <div 
              key={index} 
              className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
              style={{ transform: `translateX(${(index - currentSlide) * 100}%)` }}
            >
              <div className="carousel-image-wrapper">
                <img src={slide.image} alt={`Slide ${index + 1}`} className="carousel-full-image"/>
              </div>
            </div>
          ))}
        </div>

        <div className="carousel-indicators">
          {carouselSlides.map((_, index) => (
            <button
              key={index}
              className={`carousel-indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="hero-search-section">
        <form onSubmit={handleSearch} className="hero-search-form">
          <div className="search-container">
            <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input type="text" placeholder="Search by title or author..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="hero-search-input" aria-label="Search books"/>
            <button type="submit" className="search-button">
              <span>Search</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        </form>
        <div className="category-dropdown">
          <label htmlFor="category-select" className="sr-only">Select a category</label>
          <select id="category-select" value={selectedCategory} onChange={(e) => handleCategoryChange(e.target.value)} className="category-select">
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
      </div>
    </section>
  )
}
