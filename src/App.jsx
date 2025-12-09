/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import LoadingSpinner from './components/LoadingSpinner';

const API_KEY = '4e44d9029b1270a757cddc766a1bcb63'; 
const BASE_URL = 'https://api.themoviedb.org/3';

function App() {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const searchMovies = async () => {
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    setError('');
    setHasSearched(true);

    try {
      const response = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchQuery)}&page=1`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch movies');
      }
      
      const data = await response.json();
      setMovies(data.results || []);
    } catch (err) {
      setError('Something went wrong while searching for movies. Please try again.');
      setMovies([]);
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[conic-gradient(from_180deg_at_50%_50%,transparent,rgba(147,51,234,0.1),transparent)]"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-12">
        <Header />
        
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearch={searchMovies}
          isLoading={isLoading}
        />

        {/* Content Area */}
        <div className="relative">
          {isLoading && <LoadingSpinner />}

          {error && (
            <div className="text-center py-12 animate-fade-in">
              <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-8 max-w-md mx-auto">
                <div className="text-red-400 text-5xl mb-4">⚠️</div>
                <h3 className="text-xl font-semibold text-red-300 mb-2">Oops! Something went wrong</h3>
                <p className="text-red-200">{error}</p>
                <button 
                  onClick={searchMovies}
                  className="mt-4 btn-primary"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}

          {!isLoading && !error && movies.length === 0 && hasSearched && (
            <div className="text-center py-12 animate-fade-in">
              <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8 max-w-md mx-auto">
                <div className="text-gray-400 text-5xl mb-4">🎬</div>
                <h3 className="text-xl font-semibold text-gray-300 mb-2">No movies found</h3>
                <p className="text-gray-400">Try searching for something else!</p>
              </div>
            </div>
          )}

          {!isLoading && !error && movies.length > 0 && (
            <>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">
                  Search Results
                </h2>
                <p className="text-gray-400">
                  Found {movies.length} movies for "{searchQuery}"
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {movies.map((movie, index) => (
                  <div key={movie.id} style={{ animationDelay: `${index * 0.1}s` }}>
                    <MovieCard movie={movie} />
                  </div>
                ))}
              </div>
            </>
          )}

          {!hasSearched && (
            <div className="text-center py-12 animate-fade-in">
              <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-8 max-w-2xl mx-auto">
                <div className="text-6xl mb-6">🍿</div>
                <h2 className="text-2xl font-bold text-white mb-4">
                  Welcome to CineSearch
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  Search for any movie to get started. Try searching for popular titles like "Avengers", "Inception", or "The Dark Knight"
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  {['Avengers', 'Inception', 'Spider-Man', 'Interstellar'].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => {
                        setSearchQuery(suggestion);
                        setTimeout(searchMovies, 100);
                      }}
                      className="bg-gray-700 hover:bg-gray-600 text-gray-200 px-4 py-2 rounded-full text-sm transition-colors duration-200"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center mt-20 pt-8 border-t border-gray-800">
          <p className="text-gray-500">
            Made with using React & Tailwind CSS
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;

