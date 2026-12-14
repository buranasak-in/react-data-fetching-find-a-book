import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const searchBooks = async (searchText) => {
    setIsLoading(true);
    try {
      const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(
        searchText,
      )}`;
      const result = await axios.get(url);
      const bookList = Array.isArray(result.data?.docs) ? result.data.docs : [];
      setBooks(bookList);
    } catch (error) {
      console.error("Error fetching books:", error);
      setBooks([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const trimmed = query.trim();

    if (!trimmed) {
      setBooks([]);
      return;
    }

    const timer = setTimeout(() => {
      searchBooks(trimmed);
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="App">
      <h1>Find a Book</h1>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search book..."
      />

      {isLoading && <p>Loading...</p>}

      <ul>
        {books.map((book, index) => (
          <li key={book.key || `${book.title}-${index}`}>{book.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
