function FilterButtons({ currentFilter, setFilter }) {
    const filters = ['all', 'pending', 'completed'];
  
    return (
      <div className="filter-wrapper">
        {filters.map(f => (
          <button 
            key={f}
            className={`filter-pill ${currentFilter === f ? 'active' : ''}`} 
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
    );
  }
  
  export default FilterButtons;