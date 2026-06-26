import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

import { BookmarkProvider } from "./context/BookmarkContext";
import Sidebar from "./components/Sidebar";
import { HomePage, MoviesPage, SeriesPage, BookmarkedPage } from "./components/Pages";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activePage, setActivePage] = useState("Home");
  const [query, setQuery] = useState("");

  useEffect(() => {
    axios
      .get("https://raw.githubusercontent.com/lomsadze123/movie-api/refs/heads/main/data.json")
      .then((res) => {
        setMovies(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load movies.");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    setQuery("");
    document.title = "Movies";
  }, [activePage]);

  return (
    <BookmarkProvider>
      <div className="app-container">
        <div className="app-layout">
          <Sidebar activePage={activePage} setActivePage={setActivePage} />

          <main className="main-content">
            {loading && <div className="loading-text">Loading...</div>}
            {error && <div className="error-text">{error}</div>}
            
            {!loading && !error && (
              <>
                {activePage === "Home" && <HomePage movies={movies} query={query} setQuery={setQuery} />}
                {activePage === "Movies" && <MoviesPage movies={movies} query={query} setQuery={setQuery} />}
                {activePage === "TV Series" && <SeriesPage movies={movies} query={query} setQuery={setQuery} />}
                {activePage === "Bookmarked" && <BookmarkedPage movies={movies} query={query} setQuery={setQuery} />}
              </>
            )}
          </main>
        </div>
      </div>
    </BookmarkProvider>
  );
}