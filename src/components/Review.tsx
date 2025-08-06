import React from 'react';
import { useState } from 'react';

interface ReviewProps {
  onSubmit: (rating: number, comment: string) => void;
}

const Review: React.FC<ReviewProps> = ({ onSubmit }) => {
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
  };

  const handleSubmit = () => {
    if (rating === 0) {
      setError('Please provide a rating.');
      return;
    }
    onSubmit(rating, comment);
    setRating(0);
    setComment('');
    setError(null);
  };

  return (
    <div className="p-4 border rounded-md">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={
              star <= rating ? 'text-yellow-500' : 'text-gray-400'
            }
            onClick={() => handleRatingChange(star)}
          >
            ★
          </button>
        ))}
      </div>
      <textarea
        className="w-full mt-2 border rounded-md p-2"
        placeholder="Write your review here..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        aria-label="Review comment"
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <button
        className="mt-2 bg-blue-500 text-white px-4 py-2 rounded-md"
        onClick={handleSubmit}
      >
        Submit
      </button>
    </div>
  );
};

export default Review;
