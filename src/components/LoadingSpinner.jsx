import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative">
        <div className="animate-spin h-16 w-16 border-4 border-blue-500 border-t-transparent rounded-full"></div>
        <div className="animate-ping absolute top-2 left-2 h-12 w-12 border-4 border-purple-500 border-t-transparent rounded-full opacity-30"></div>
      </div>
      <p className="mt-6 text-gray-400 text-lg animate-pulse">Searching for movies...</p>
    </div>
  );
};

export default LoadingSpinner;