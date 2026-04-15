function SearchBar({ searchTerm, onSearch, inputRef }) {
  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
      />

      <button onClick={() => inputRef.current.focus()}>
        Focus Input
      </button>
    </div>
  );
}

export default SearchBar;