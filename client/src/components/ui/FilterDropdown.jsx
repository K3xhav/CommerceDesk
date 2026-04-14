function FilterDropdown({ label, value, options, onChange }) {
  return (
    <label className='toolbar-control'>
      <span>{label}</span>
      <select className='input' value={value} onChange={onChange}>
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default FilterDropdown;
