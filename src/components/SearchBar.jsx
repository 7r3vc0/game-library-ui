// SearchBar.jsx
export default function SearchBar({ searchTerm, onSearchTermChange, onSearchSubmit }) {
  return (
    <form className="search-bar" onSubmit={onSearchSubmit}>
      <label className="search-label">
        Search games
        <input
          className="search-input"
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchTermChange(e.target.value)}
          placeholder="Type a title, e.g. Halo, Mario..."
        />
      </label>
      <button className="search-button" type="submit">
        Search
      </button>
    </form>
  );
}