import React from 'react';

const SearchBar = ({ searchQuery, setSearchQuery, onSearch, isLoading }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch();
    }
  };

  const handleInputChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-12 bg-black/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg animate-fade-in">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={handleInputChange}
            placeholder="Search for movies...."
            className="search-input pr-16 bg-black text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-xl w-full py-3 px-6 transition-all duration-300"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !searchQuery.trim()}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-600 text-white p-2 rounded-xl transition-all duration-300 "
          >
            {isLoading ? (
              <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
            ) : (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            )}
          </button>
        </div>
      </form>
      
      <div className="mt-4 text-center">
        <p className="text-gray-400 text-sm">
          Discover amazing movies from around the world
        </p>
      </div>
    </div>
  );
};

export default SearchBar;