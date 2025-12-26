import { Routes, Route } from 'react-router-dom'
import './App.css'
import { StoreProvider } from './context/StoreContext'
import Header from './components/Header'
import Home from './pages/Home'
import BookDetails from './pages/BookDetails'
import Checkout from './pages/Checkout'
import Cart from './pages/Cart'
import Confirmation from './pages/Confirmation'
import Dashboard from './pages/Dashboard'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function App() {
  return (
    <StoreProvider>
      <div className="app-root">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/books/:id" element={<BookDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/confirmation/:reservationId" element={<Confirmation />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </StoreProvider>
  )
}

export default App
