import SearchBar from "./SearchBar";
import Grid from "./Grid";
import TrendingRow from "./TrendingRow";
import { useBookmarks } from "../context/BookmarkContext";

export function HomePage({ movies, query, setQuery }) {
  const trending = movies.filter((m) => m.isTrending);
  const recommended = movies.filter((m) => !m.isTrending);

  if (query.trim()) {
    const results = movies.filter((m) =>
      m.title.toLowerCase().includes(query.toLowerCase())
    );
    return (
      <>
        <SearchBar query={query} setQuery={setQuery} />
        <Grid movies={results} label={`Found ${results.length} result${results.length !== 1 ? "s" : ""} for '${query}'`} />
      </>
    );
  }

  return (
    <>
      <SearchBar query={query} setQuery={setQuery} />
      <TrendingRow movies={trending} />
      <Grid movies={recommended} label="Recommended for you" />
    </>
  );
}

export function MoviesPage({ movies, query, setQuery }) {
  const filtered = movies
    .filter((m) => m.category === "Movie")
    .filter((m) => !query.trim() || m.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <SearchBar query={query} setQuery={setQuery} />
      <Grid
        movies={filtered}
        label={query.trim() ? `Found ${filtered.length} result${filtered.length !== 1 ? "s" : ""} for '${query}'` : "Movies"}
      />
    </>
  );
}

export function SeriesPage({ movies, query, setQuery }) {
  const filtered = movies
    .filter((m) => m.category === "TV Series")
    .filter((m) => !query.trim() || m.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <SearchBar query={query} setQuery={setQuery} />
      <Grid
        movies={filtered}
        label={query.trim() ? `Found ${filtered.length} result${filtered.length !== 1 ? "s" : ""} for '${query}'` : "TV Series"}
      />
    </>
  );
}

export function BookmarkedPage({ movies, query, setQuery }) {
  const { isBookmarked } = useBookmarks();
  const saved = movies.filter((m) => isBookmarked(m.title));
  const filtered = query.trim()
    ? saved.filter((m) => m.title.toLowerCase().includes(query.toLowerCase()))
    : saved;

  const films = filtered.filter((m) => m.category === "Movie");
  const series = filtered.filter((m) => m.category === "TV Series");

  return (
    <>
      <SearchBar query={query} setQuery={setQuery} />
      {filtered.length === 0 && (
        <p className="no-results-text">
          {query.trim() ? `No results for '${query}'` : "No bookmarked content yet."}
        </p>
      )}
      {films.length > 0 && <Grid movies={films} label="Bookmarked Movies" />}
      {series.length > 0 && <Grid movies={series} label="Bookmarked TV Series" />}
    </>
  );
}