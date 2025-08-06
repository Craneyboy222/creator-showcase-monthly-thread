import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

interface RatingProps {
  totalStars?: number;
  onRatingSelect: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ totalStars = 5, onRatingSelect }) => {
  const [selectedStars, setSelectedStars] = useState(0);

  const handleStarClick = (index: number) => {
    setSelectedStars(index);
    onRatingSelect(index);
  };

  return (
    <div className="rating flex">
      {[...Array(totalStars)].map((_, index) => (
        <FaStar
          key={index}
          size={24}
          className={`cursor-pointer ${index < selectedStars ? 'text-yellow-500' : 'text-gray-400'}`}
          onClick={() => handleStarClick(index + 1)}
          aria-label={`Rate ${index + 1} star`}
        />
      ))}
    </div>
  );
};

export default Rating;
