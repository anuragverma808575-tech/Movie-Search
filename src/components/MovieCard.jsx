import React from 'react';

const MovieCard = ({ movie }) => {
  const imageUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://images.pexels.com/photos/436413/pexels-photo-436413.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop';

  const getRatingColor = (rating) => {
    if (rating >= 8) return 'text-green-400';
    if (rating >= 6) return 'text-yellow-400';
    return 'text-red-400';
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown';
    return new Date(dateString).getFullYear();
  };

  return (
    <div className="movie-card animate-slide-up">
      <div className="relative overflow-hidden">
        <img 
          src={imageUrl} 
          alt={movie.title}
          className="w-full h-80 object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1">
          <span className={`text-sm font-bold ${getRatingColor(movie.vote_average)}`}>
            ⭐ {movie.vote_average?.toFixed(1)}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 line-clamp-2 leading-tight">
          {movie.title}
        </h3>
        
        <div className="flex justify-between items-center mb-3">
          <span className="text-gray-400 text-sm">
            {formatDate(movie.release_date)}
          </span>
          <span className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-xs font-medium">
            {movie.vote_count} votes
          </span>
        </div>
        
        <p className="text-gray-300 text-sm line-clamp-3 leading-relaxed">
          {movie.overview || 'No description available.'}
        </p>
        
        <div className="mt-4 pt-4 border-t border-gray-700">
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-500 uppercase tracking-wide">
              Movie
            </span>
            <span className="text-sm text-gray-400">
              ID: {movie.id}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;