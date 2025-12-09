import React from 'react';

const Header = () => {
  return (
    <header className="text-center mb-12 animate-fade-in">
      <div className="relative inline-block">
        <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-4">
          CineSearch
        </h1>
        <div className="absolute -inset-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 blur-2xl -z-10 rounded-full"></div>
      </div>
      
      <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
        Your gateway to discovering incredible movies from around the world
      </p>
      
      <div className="mt-8 flex justify-center space-x-8 text-sm text-gray-400">
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
          <span>Live Search</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></span>
          <span>Real-time Data</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></span>
          <span>HD Quality</span>
        </div>
      </div>
    </header>
  );
};

export default Header;