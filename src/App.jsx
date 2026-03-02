import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [book, setBook] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://shiny-fishstick-4jwv74jrx7vqh5xv6-5000.app.github.dev/books"
        );

        if (!response.ok) {
          throw new Error(`HTTP error: Status ${response.status}`);
        }

        const result = await response.json();
        setBook(result.books); 
        setError(null);
      } catch (err) {
        console.error(err);
        setError(err.message);
        setBook([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const bookList = book.map((b) => (
    <div key={b.id} className="book-card">
      <div className="book-image-container">
        <img src={b.image_url} alt={b.title} className="book-image" />
      </div>
      <div className="book-info">
        <h3 className="book-title">{b.title}</h3>
        <p className="book-author">by {b.author}</p>
        <p className="book-price">${b.price}</p>
      </div>
    </div>
  ));

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-top">
          <h1>Anime Ebook Store</h1>
          <div className="search-box">
            <input type="text" placeholder="Search books..." />
          </div>
        </div>
        <p className="subtitle">Discover amazing anime stories</p>
        <nav className="categories">
          <a href="#">Action</a>
          <a href="#">Fantasy</a>
          <a href="#">Romance</a>
          <a href="#">Sci-Fi</a>
          <a href="#">Mystery</a>
        </nav>
      </header>

      {loading && <div className="loading-message">Loading books...</div>}
      {error && <div className="error-message">Error: {error}</div>}

      {!loading && !error && book.length === 0 && (
        <div className="no-books-message">No books found</div>
      )}

      {!loading && !error && book.length > 0 && (
        <div className="books-grid">{bookList}</div>
      )}

      <footer className="app-footer">
        © {new Date().getFullYear()} Anime Ebook Store. All rights reserved.
      </footer>
    </div>
  );
}

export default App;