import React, { createContext, useContext, useEffect, useState } from 'react'
import { sampleBooks } from '../utils/sampleData'
import { v4 as uuidv4 } from 'uuid'

const StoreContext = createContext(null)

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

const getLS = (key, fallback) => {
  const raw = localStorage.getItem(key)
  return raw ? JSON.parse(raw) : fallback
}

export const useStore = () => useContext(StoreContext)

export function StoreProvider({ children }) {
  const [books, setBooks] = useState(() => getLS('bn_books', sampleBooks))
  const [cart, setCart] = useState(() => getLS('bn_cart', []))
  const [reservations, setReservations] = useState(() => getLS('bn_reservations', []))
  const [wishlist, setWishlist] = useState(() => getLS('bn_wishlist', []))
  const [totalBorrowed, setTotalBorrowed] = useState(() => Number(localStorage.getItem('bn_totalBorrowed') || 0))
  const [theme, setTheme] = useState(() => localStorage.getItem('bn_theme') || 'light')
  const [serverUser, setServerUser] = useState(null)

  useEffect(() => localStorage.setItem('bn_books', JSON.stringify(books)), [books])
  useEffect(() => localStorage.setItem('bn_cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('bn_reservations', JSON.stringify(reservations)), [reservations])
  useEffect(() => localStorage.setItem('bn_totalBorrowed', String(totalBorrowed)), [totalBorrowed])
  useEffect(() => localStorage.setItem('bn_wishlist', JSON.stringify(wishlist)), [wishlist])
  useEffect(() => {
    localStorage.setItem('bn_theme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Try loading books from backend API; fall back to local sampleData
  useEffect(() => {
    const controller = new AbortController()
    async function loadBooks() {
      try {
        const res = await fetch(`${API_BASE}/books`, { signal: controller.signal })
        if (!res.ok) return
        const data = await res.json()
        if (Array.isArray(data) && data.length) {
          setBooks(data)
        }
      } catch (e) {
        // ignore network errors; continue using local sample
      }
    }
    loadBooks()
    return () => controller.abort()
  }, [])

  useEffect(() => {
    const borrowed = reservations.reduce((sum, r) => {
      if (r.status === 'picked-up') {
        return sum + (r.items ? r.items.length : 0)
      }
      return sum
    }, 0)
    setTotalBorrowed(borrowed)
  }, [reservations])

  // Load demo user, then reservations and wishlist from backend to hydrate UI from DB
  useEffect(() => {
    const controller = new AbortController()
    async function loadUserData() {
      try {
        const u = await fetch(`${API_BASE}/users/demo`, { signal: controller.signal })
        if (!u.ok) return
        const user = await u.json()
        if (!user?.id) return
        setServerUser(user)

        // Reservations
        try {
          const r = await fetch(`${API_BASE}/reservations/user/${user.id}`, { signal: controller.signal })
          if (r.ok) {
            const list = await r.json()
            if (Array.isArray(list)) {
              const mapped = list.map((rv) => ({
                id: rv.id,
                status: rv.status === 'picked_up' ? 'picked-up' : rv.status,
                createdAt: rv.createdAt,
                pickedAt: rv.pickedAt,
                user: rv.user || user,
                items: (rv.items || []).map((it) => ({
                  bookId: it.bookId,
                  quantity: it.quantity || 1,
                  pickupDate: it.pickupDate,
                  dueDate: it.dueDate,
                  duration: it.duration,
                  status: it.status,
                  extended: !!it.extended,
                })),
              }))
              setReservations(mapped)
            }
          }
        } catch (e) {
          // ignore reservation fetch errors
        }

        // Wishlist -> store as bookId[] in UI
        try {
          const w = await fetch(`${API_BASE}/wishlist/${user.id}`, { signal: controller.signal })
          if (w.ok) {
            const list = await w.json()
            if (Array.isArray(list)) {
              setWishlist(list.map((x) => x.bookId))
            }
          }
        } catch (e) {
          // ignore wishlist fetch errors
        }
      } catch {
        // backend not up; keep local-only state
      }
    }
    loadUserData()
    return () => controller.abort()
  }, [])

  const addToCart = (bookId) => {
    const book = books.find((b) => b.id === bookId)
    if (!book) return { success: false, message: 'Book not found' }
    if (book.copies <= 0) return { success: false, message: 'Book is currently unavailable for reservation.' }
    if (cart.find((c) => c.bookId === bookId)) return { success: true, message: 'Book already in cart', alreadyInCart: true }
    if (cart.reduce((sum, c) => sum + (c.quantity || 1), 0) >= 5) return { success: false, message: 'You cannot reserve more than 5 books at a time.' }
    setCart((s) => [...s, { bookId, quantity: 1 }])
    return { success: true, message: 'Book added to reservation cart.' }
  }

  const removeFromCart = (bookId) => setCart((s) => s.filter((c) => c.bookId !== bookId))

  function updateCartQuantity(bookId, quantity) {
    const book = books.find((b) => b.id === bookId)
    if (!book) return { success: false, message: 'Book not found' }
    const otherBooksTotal = cart.reduce((sum, c) => c.bookId === bookId ? sum : sum + (c.quantity || 1), 0)
    const maxAllowedForThisBook = 5 - otherBooksTotal
    const maxQuantity = Math.min(book.copies, maxAllowedForThisBook)
    const newQuantity = Math.max(1, Math.min(quantity, maxQuantity))
    setCart((s) => s.map((c) => c.bookId === bookId ? { ...c, quantity: newQuantity } : c))
    return { success: true, quantity: newQuantity }
  }

  function isInCart(bookId) {
    return cart.some((c) => c.bookId === bookId)
  }

  async function toggleWishlist(bookId) {
    try {
      const userRes = await fetch(`${API_BASE}/users/demo`)
      const user = await userRes.json()
      if (wishlist.includes(bookId)) {
        await fetch(`${API_BASE}/wishlist/${user.id}/${bookId}`, { method: 'DELETE' })
        setWishlist((s) => s.filter((id) => id !== bookId))
      } else {
        await fetch(`${API_BASE}/wishlist`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId: user.id, bookId }),
        })
        setWishlist((s) => [...s, bookId])
      }
    } catch (e) {
      setWishlist((s) => (s.includes(bookId) ? s.filter((id) => id !== bookId) : [...s, bookId]))
    }
  }

  async function confirmReservation(reservationData) {
    const itemsWithDue = reservationData.items.map((it) => {
      const pickup = new Date(it.pickupDate)
      const due = new Date(pickup)
      due.setDate(due.getDate() + Number(it.duration))
      return { ...it, dueDate: due.toISOString(), extended: false, status: 'pending' }
    })

    // Attempt to save reservation to backend DB
    try {
      const user = serverUser ?? (await (await fetch(`${API_BASE}/users/demo`)).json())
      const payload = {
        userId: user.id,
        items: reservationData.items.map((it) => ({
          bookId: it.bookId,
          quantity: it.quantity || 1,
          pickupDate: it.pickupDate,
          duration: Number(it.duration),
        })),
      }
      const resvRes = await fetch(`${API_BASE}/reservations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (resvRes.ok) {
        const serverResv = await resvRes.json()
        const normalizedItems = (serverResv.items || []).map((it) => ({
          ...it,
          pickupDate: it.pickupDate,
          dueDate: it.dueDate,
          quantity: it.quantity || 1,
          status: it.status === 'reserved' ? 'pending' : it.status,
        }))
        const created = {
          id: serverResv.id,
          status: serverResv.status === 'picked_up' ? 'picked-up' : serverResv.status,
          createdAt: serverResv.createdAt || new Date().toISOString(),
          pickedAt: serverResv.pickedAt,
          items: normalizedItems,
          user: serverResv.user || user,
        }
        setReservations((s) => [created, ...s])
        setBooks((prev) => prev.map((b) => {
          const reservedItem = normalizedItems.find((it) => it.bookId === b.id)
          if (reservedItem) {
            if (reservedItem.book) {
              return { ...b, copies: reservedItem.book.copies, availability: reservedItem.book.availability }
            }
            const newCopies = Math.max(0, b.copies - reservedItem.quantity)
            return { ...b, copies: newCopies, availability: newCopies > 0 ? 'Available' : 'Reserved' }
          }
          return b
        }))
        setCart([])
        return created.id
      }
    } catch (e) {
      // network failure; fall back to client-only behavior
    }

    // Fallback: local-only reservation
    const id = uuidv4()
    const created = {
      id,
      ...reservationData,
      items: itemsWithDue,
      status: 'pending',
      createdAt: new Date().toISOString(),
      user: serverUser || { name: reservationData?.user?.name || 'Local User', email: reservationData?.user?.email || 'local@example.com' },
    }
    setReservations((s) => [created, ...s])
    setBooks((prev) => prev.map((b) => {
      const reservedItem = reservationData.items.find((it) => it.bookId === b.id)
      if (reservedItem) {
        const quantity = reservedItem.quantity || 1
        const newCopies = Math.max(0, b.copies - quantity)
        return { ...b, copies: newCopies, availability: newCopies > 0 ? 'Available' : 'Reserved' }
      }
      return b
    }))
    setCart([])
    return id
  }

  async function pickupReservation(reservationId) {
    const resv = reservations.find((r) => r.id === reservationId)
    if (!resv) return { success: false, message: 'Reservation not found' }
    if (resv.status !== 'pending') return { success: false, message: 'Reservation already processed' }
    try {
      const resp = await fetch(`${API_BASE}/reservations/${reservationId}/pickup`, { method: 'PUT' })
      if (resp.ok) {
        const serverResv = await resp.json()
        const updated = {
          id: serverResv.id,
          status: 'picked-up',
          createdAt: serverResv.createdAt,
          pickedAt: serverResv.pickedAt || new Date().toISOString(),
          user: serverResv.user || resv.user,
          items: (serverResv.items || []).map((it) => ({
            ...it,
            status: 'borrowed',
            borrowedAt: new Date().toISOString(),
          })),
        }
        setReservations((s) => s.map((r) => (r.id === reservationId ? updated : r)))
        setBooks((prev) => prev.map((b) => {
          const borrowedItem = updated.items.find((it) => it.bookId === b.id)
          if (borrowedItem?.book) return { ...b, availability: borrowedItem.book.availability }
          return borrowedItem ? { ...b, availability: 'Borrowed' } : b
        }))
        return { success: true, message: 'Marked as picked up' }
      }
    } catch (e) {}
    const updated = { ...resv, status: 'picked-up', pickedAt: new Date().toISOString() }
    updated.items = updated.items.map((it) => ({ ...it, status: 'borrowed', borrowedAt: new Date().toISOString() }))
    setReservations((s) => s.map((r) => (r.id === reservationId ? updated : r)))
    setBooks((prev) => prev.map((b) => {
      const borrowedItem = updated.items.find((it) => it.bookId === b.id)
      return borrowedItem ? { ...b, availability: 'Borrowed' } : b
    }))
    return { success: true, message: 'Marked as picked up' }
  }

  async function extendBorrowing(reservationId, bookId) {
    const resv = reservations.find((r) => r.id === reservationId)
    if (!resv) return { success: false, message: 'Reservation not found' }
    const item = resv.items.find((it) => it.bookId === bookId)
    if (!item) return { success: false, message: 'Book not found in reservation' }
    if (item.extended) return { success: false, message: 'Extension already used for this book' }
    if (item.status !== 'borrowed') return { success: false, message: 'Can only extend after pickup (borrowed)' }
    try {
      const resp = await fetch(`${API_BASE}/reservations/${reservationId}/extend/${bookId}`, { method: 'PATCH' })
      if (resp.ok) {
        const updatedItem = await resp.json()
        item.dueDate = updatedItem.dueDate
      }
    } catch (e) {}
    if (reservations.some((r) => r.id !== reservationId && r.items.some((it) => it.bookId === bookId))) return { success: false, message: 'Cannot extend: another reservation exists for this book' }
    item.extended = true
    const due = new Date(item.dueDate)
    due.setDate(due.getDate() + 7)
    item.dueDate = due.toISOString()
    setReservations((s) => s.map((r) => r.id === reservationId ? { ...resv } : r))
    return { success: true, message: 'Borrowing extended by 7 days', dueDate: item.dueDate }
  }

  async function cancelReservation(reservationId) {
    const res = reservations.find((r) => r.id === reservationId)
    if (!res) return { success: false, message: 'Reservation not found' }
    if (res.status !== 'pending') return { success: false, message: 'Only pending reservations can be cancelled' }
    try { await fetch(`${API_BASE}/reservations/${reservationId}`, { method: 'DELETE' }) } catch(e) {}
    setBooks((prev) => prev.map((b) => {
      const returnedItem = res.items.find((it) => it.bookId === b.id)
      if (returnedItem) {
        const quantity = returnedItem.quantity || 1
        return { ...b, copies: b.copies + quantity, availability: 'Available' }
      }
      return b
    }))
    setReservations((s) => s.filter((r) => r.id !== reservationId))
    return { success: true, message: 'Reservation cancelled and copies restored' }
  }

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  const value = {
    books,
    cart,
    wishlist,
    reservations,
    totalBorrowed,
    theme,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    isInCart,
    toggleWishlist,
    confirmReservation,
    cancelReservation,
    pickupReservation,
    extendBorrowing,
    toggleTheme,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export default StoreContext
