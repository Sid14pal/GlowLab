import React from 'react';
import { Star, StarHalf } from 'lucide-react';

export const Rating = ({ value, count, className = '', showText = true }) => {
  const stars = [];
  const floorValue = Math.floor(value);
  const hasHalf = value % 1 >= 0.4 && value % 1 <= 0.8;

  for (let i = 1; i <= 5; i++) {
    if (i <= floorValue) {
      stars.push(<Star key={i} className="w-3.5 h-3.5 fill-secondary text-secondary" />);
    } else if (i === floorValue + 1 && hasHalf) {
      stars.push(<StarHalf key={i} className="w-3.5 h-3.5 fill-secondary text-secondary" />);
    } else {
      stars.push(<Star key={i} className="w-3.5 h-3.5 text-borders" />);
    }
  }

  return (
    <div 
      className={`flex items-center space-x-1 ${className}`}
      aria-label={`Rated ${value} out of 5 stars based on ${count} reviews`}
    >
      <div className="flex items-center space-x-0.5" aria-hidden="true">
        {stars}
      </div>
      {showText && (
        <span className="text-xs text-muted-gray ml-1.5" aria-hidden="true">
          {value} ({count})
        </span>
      )}
    </div>
  );
};

export default Rating;
