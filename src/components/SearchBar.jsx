export default function SearchBar({
    searchTerm,
    onSearchTermChange,
    onSearchSubmit
}) {
    return (
        <form onSubmit={onSearchSubmit}>
            <label htmlFor="Search">Search by title:</label>
            <input
                id="search"
                type="text"
                value={searchTerm}
                onChange={(event)=> onSearchTermChange(event.target.value)}
                placeholder="e.g. Halo 3, Bloodborne..."
            />
            <button type="submit">Search</button>
        </form>
    )
}