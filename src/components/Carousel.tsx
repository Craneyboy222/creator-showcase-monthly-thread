import React, { useState } from 'react';

interface CarouselProps {
  items: React.ReactNode[];
}

const Carousel: React.FC<CarouselProps> = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
  };

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + items.length) % items.length);
  };

  return (
    <div className="carousel">
      <button onClick={handlePrevious} aria-label="Previous item">{'<'}</button>
      <div className="carousel-item">{items[currentIndex]}</div>
      <button onClick={handleNext} aria-label="Next item">{'>'}</button>
    </div>
  );
};

export default Carousel;
