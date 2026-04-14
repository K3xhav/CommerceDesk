function SearchInput({ value, onChange, placeholder = 'Search...' }) {
  return (
    <label className='toolbar-control toolbar-control--search'>
      <span>Search</span>
      <input
        className='input'
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </label>
  );
}

export default SearchInput;
