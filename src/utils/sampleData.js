import b1 from '../assets/book1.webp'
import b2 from '../assets/book2.jpg'
import b3 from '../assets/book3.jpeg'
import b4 from '../assets/book4.jpg'
import b5 from '../assets/book5.jpg'
import b6 from '../assets/book6.jpg'
import b7 from '../assets/book7.jpg'
import b8 from '../assets/book8.webp'
import b9 from '../assets/book9.webp'
import b10 from '../assets/book10.webp'
import b11 from '../assets/book11.jpg'
import b12 from '../assets/book12.webp'

export const sampleBooks = [
  {
    id: 'b1',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    genre: 'Technology',
    copies: 5,
    availability: 'Available',
    rating: 4.5,
    cover: b1,
    isbn: '9780262033848',
    publisher: 'MIT Press',
    year: 2009,
    pages: 1312,
    description: 'Comprehensive textbook covering a broad range of algorithms in depth.',
    reviews: [
      { user: 'Alice', rating: 5, comment: 'Excellent reference.' },
      { user: 'Bob', rating: 4, comment: 'Dense but thorough.' }
    ]
  },
  {
    id: 'b2',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    genre: 'Fiction',
    copies: 5,
    availability: 'Available',
    rating: 4.8,
    cover: b2,
    isbn: '9780141439518',
    publisher: 'Penguin Classics',
    year: 1813,
    pages: 432,
    description: 'A romantic novel of manners that critiques the British landed gentry at the end of the 18th century.',
    reviews: [
      { user: 'Emma', rating: 5, comment: 'Timeless classic with witty dialogue.' },
      { user: 'Carlos', rating: 5, comment: 'A masterpiece of romantic literature.' }
    ]
  },
  {
    id: 'b3',
    title: 'Clean Code',
    author: 'Robert Martin',
    genre: 'Technology',
    copies: 5,
    availability: 'Available',
    rating: 4.8,
    cover: b3,
    isbn: '9780201616224',
    publisher: 'Addison-Wesley',
    year: 1999,
    pages: 320,
    description: 'Practical advice for software developers.',
    reviews: [
      { user: 'Dana', rating: 5, comment: 'Timeless guidance.' }
    ]
  },
  {
    id: 'b4',
    title: '1984',
    author: 'George Orwell',
    genre: 'Fiction',
    copies: 5,
    availability: 'Available',
    rating: 4.6,
    cover: b4,
    isbn: '9780451524935',
    publisher: 'Secker & Warburg',
    year: 1949,
    pages: 328,
    description: 'A dystopian social science fiction novel and cautionary tale about totalitarianism.',
    reviews: [
      { user: 'Eve', rating: 5, comment: 'Haunting and powerful.' }
    ]
  },
  {
    id: 'b5',
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    genre: 'Science',
    copies: 5,
    availability: 'Available',
    rating: 4.4,
    cover: b5,
    isbn: '9780553380163',
    publisher: 'Bantam',
    year: 1988,
    pages: 256,
    description: 'An overview of cosmology for the general reader.',
    reviews: [
      { user: 'Frank', rating: 4, comment: 'Accessible introduction to big ideas.' }
    ]
  },
  {
    id: 'b6',
    title: 'Guns, Germs, and Steel',
    author: 'Jared Diamond',
    genre: 'History',
    copies: 5,
    availability: 'Available',
    rating: 4.3,
    cover: b6,
    isbn: '9780393354324',
    publisher: 'W. W. Norton & Company',
    year: 1997,
    pages: 480,
    description: 'An analysis of how environment and geography shaped the modern world.',
    reviews: [
      { user: 'Gina', rating: 4, comment: 'Ambitious and insightful.' }
    ]
  },
  {
    id: 'b7',
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Science',
    copies: 5,
    availability: 'Available',
    rating: 4.7,
    cover: b7,
    isbn: '9780132350884',
    publisher: 'Avery',
    year: 2018,
    pages: 320,
    description: 'A proven framework for building good habits and breaking bad ones with tiny changes.',
    reviews: [
      { user: 'Hank', rating: 5, comment: 'Must-read for developers.' }
    ]
  },
  {
    id: 'b8',
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    genre: 'Fiction',
    copies: 5,
    availability: 'Available',
    rating: 4.8,
    cover: b8,
    isbn: '9780547928227',
    publisher: 'George Allen & Unwin',
    year: 1937,
    pages: 310,
    description: 'A fantasy novel and prelude to the Lord of the Rings.',
    reviews: [
      { user: 'Ivy', rating: 5, comment: 'Charming and adventurous.' }
    ]
  },
  {
    id: 'b9',
    title: 'The Selfish Gene',
    author: 'Richard Dawkins',
    genre: 'Science',
    copies: 5,
    availability: 'Available',
    rating: 4.2,
    cover: b9,
    isbn: '9780199291151',
    publisher: 'Oxford University Press',
    year: 1976,
    pages: 360,
    description: 'An influential work on evolution and gene-centered view of life.',
    reviews: [
      { user: 'Jon', rating: 4, comment: 'Challenging and thought-provoking.' }
    ]
  },
  {
    id: 'b10',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    genre: 'Fiction',
    copies: 5,
    availability: 'Available',
    rating: 4.9,
    cover: b10,
    isbn: '9780439708180',
    publisher: 'HarperOne',
    year: 1988,
    pages: 208,
    description: 'A philosophical novel about a shepherd boy who dreams of treasure and embarks on a journey of self-discovery.',
    reviews: [
      { user: 'Sarah', rating: 5, comment: 'Magical and enchanting!' },
      { user: 'Mike', rating: 5, comment: 'Perfect for all ages.' }
    ]
  },
  {
    id: 'b11',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Fiction',
    copies: 5,
    availability: 'Available',
    rating: 4.7,
    cover: b11,
    isbn: '9780743273565',
    publisher: 'Scribner',
    year: 1925,
    pages: 180,
    description: 'A tragic story of Jay Gatsby and his impossible love for Daisy Buchanan in the Jazz Age.',
    reviews: [
      { user: 'Tom', rating: 5, comment: 'Beautiful prose and timeless themes.' },
      { user: 'Linda', rating: 4, comment: 'A compelling look at the American Dream.' }
    ]
  },
  {
    id: 'b12',
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    genre: 'Fiction',
    copies: 5,
    availability: 'Available',
    rating: 4.5,
    cover: b12,
    isbn: '9780316769174',
    publisher: 'Little, Brown and Company',
    year: 1951,
    pages: 277,
    description: 'The story of teenage rebellion and alienation told through the eyes of Holden Caulfield.',
    reviews: [
      { user: 'Rachel', rating: 5, comment: 'Captures teenage angst perfectly.' },
      { user: 'David', rating: 4, comment: 'A controversial but important classic.' }
    ]
  }
]
