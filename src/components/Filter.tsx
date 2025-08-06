import React from 'react';

interface FilterProps {
  categories: string[];
  selectedCategory: string;
  onSelect: (category: string) => void;
}

const Filter: React.FC<FilterProps> = ({ categories, selectedCategory, onSelect }) => {
  return (
    <div className="flex space-x-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`px-4 py-2 rounded ${selectedCategory === category ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          aria-pressed={selectedCategory === category}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default Filter;
