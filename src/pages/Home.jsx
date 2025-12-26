import React, { useState, useMemo } from 'react'
import BookGrid from '../components/BookGrid'
import HeroSection from '../components/HeroSection'
import { useStore } from '../context/StoreContext'

export default function Home() {
  const { books } = useStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = useMemo(() => ['All', ...new Set(books.map(b => b.genre))], [books])
  
  const filteredBooks = useMemo(() => {
    let filtered = selectedCategory !== 'All' ? books.filter(book => book.genre === selectedCategory) : books
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(book => book.title.toLowerCase().includes(term) || book.author.toLowerCase().includes(term) || book.isbn?.toLowerCase().includes(term))
    }
    return filtered
  }, [books, selectedCategory, searchTerm])

  return (
    <div className="page home-page">
      <HeroSection onSearch={setSearchTerm} onCategoryFilter={setSelectedCategory} categories={categories}/>
      <section className="books-section">
        {searchTerm || selectedCategory !== 'All' ? (
          <div className="filter-info">
            <h2>{searchTerm && selectedCategory !== 'All' ? `"${searchTerm}" in ${selectedCategory}` : searchTerm ? `Results for "${searchTerm}"` : `${selectedCategory} Books`}</h2>
            <p className="results-count">{filteredBooks.length} books found</p>
          </div>
        ) : (
          <div className="section-header">
            <h2 className="section-title">All Books</h2>
            <p className="section-subtitle">Browse our complete collection</p>
          </div>
        )}
        <BookGrid books={filteredBooks}/>
      </section>
    </div>
  )
}
