import { SearchIcon } from "./Icons";

export default function SearchBar({ query, setQuery }) {
  return (
    <div className="search-bar-container">
      <SearchIcon />
      <input
        type="text"
        placeholder="Search for movies or TV series"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />
    </div>
  );
}