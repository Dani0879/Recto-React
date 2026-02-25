import React from 'react';

const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-gray-200 rounded-lg shadow-md p-4 m-2 w-64 animate-pulse">
      <div className="w-full h-48 bg-gray-300 rounded"></div>
      <div className="h-4 bg-gray-300 rounded mt-2"></div>
      <div className="h-4 bg-gray-300 rounded mt-1"></div>
      <div className="h-4 bg-gray-300 rounded mt-1"></div>
    </div>
  );
};

const SkeletonLoading: React.FC = () => {
  return (
    <div className="flex flex-wrap justify-center">
      {Array.from({ length: 6 }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
};

export default SkeletonLoading;