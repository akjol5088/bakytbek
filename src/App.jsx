import React, { useState, useMemo } from 'react';
import { Search, BookOpen, Star, ArrowRight } from 'lucide-react';
import { books, categories } from './data/books';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState("Бардыгы");

  // Filter books based on search and selected category
  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            book.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === "Бардыгы" || book.category === activeCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <a href="/" className="logo">
          <BookOpen className="logo-icon" size={28} />
          <span>Санарип Китепкана</span>
        </a>
        <div className="nav-search">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Китеп, автор, же жанр боюнча издөө..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </nav>

      {/* Hero Section */}
      {searchQuery === '' && activeCategory === "Бардыгы" && (
        <section className="hero">
          <h1>Кыргыз адабиятынын алтын казынасы</h1>
          <p>Дүйнөлүк бестселлерлерден баштап, кыргыз элинин улуу чыгармаларына чейин бардыгы бир жерде. Толук окуп, жүктөп алыңыз.</p>
        </section>
      )}

      <main className="main-content">
        
        {/* Categories Bar */}
        <div className="categories-wrapper">
          {categories.map(category => (
            <button 
              key={category}
              className={`category-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Books Grid */}
        <div className="book-grid">
          {filteredBooks.length > 0 ? (
            filteredBooks.map(book => (
              <div className="book-card" key={book.id}>
                <div className="book-cover-wrapper">
                  <img src={book.cover} alt={book.title} />
                  <div className="book-cover-overlay"></div>
                </div>
                
                <div className="book-info">
                  <div className="book-category">{book.category}</div>
                  <h3 className="book-title">{book.title}</h3>
                  <div className="book-author">{book.author} • {book.year}</div>
                  <p className="book-description">{book.description}</p>
                  
                  <div className="book-card-footer">
                    <div className="book-rating">
                      <Star size={16} fill="#FCD34D" color="#FCD34D" />
                      <span>{book.rating}</span>
                    </div>
                    {/* Open actual PDF in new tab using the URL from data */}
                    <a href={book.pdfUrl} target="_blank" rel="noopener noreferrer" className="btn-read">
                      Окуу <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div style={{gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)'}}>
              <Search size={48} style={{margin: '0 auto 1rem', opacity: 0.5}} />
              <h3>Китептер табылган жок. Башка сөз менен издеп көрүңүз.</h3>
            </div>
          )}
        </div>
        
      </main>
    </>
  );
}

export default App;
