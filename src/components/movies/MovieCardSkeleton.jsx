import React from 'react';

const MovieCardSkeleton = () => {
  return (
    <div className="flex items-center space-x-4 p-4 animate-pulse bg-gray-900 rounded-lg shadow-md mb-2">
      {/* skeleton for movie poster */}
      <div className="flex-shrink-0 w-24 h-36 bg-gray-800 rounded-md"></div>

      <div className="flex-grow space-y-3">
        {/* skeleton for title */}
        <div className="h-4 bg-gray-800 rounded w-3/4"></div>
        {/* skeleton for year/genre */}
        <div className="h-3 bg-gray-800 rounded w-1/2"></div>
        {/* skeleton for short description */}
        <div className="h-3 bg-gray-800 rounded w-full"></div>
        <div className="h-3 bg-gray-800 rounded w-5/6"></div>
      </div>

      {/* skeleton for like/review button */}
      <div className="flex-shrink-0 flex flex-col items-center space-y-2">
        <div className="h-6 w-6 bg-gray-800 rounded-full"></div> {/* for like icon */}
        <div className="h-3 bg-gray-800 rounded w-10"></div> {/* for rating */}
      </div>
    </div>
  );
};

export default MovieCardSkeleton;