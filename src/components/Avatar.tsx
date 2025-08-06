import React from 'react';

interface AvatarProps {
  imageUrl: string;
  altText: string;
  size?: 'small' | 'medium' | 'large';
}

const Avatar: React.FC<AvatarProps> = ({ imageUrl, altText, size = 'medium' }) => {
  const sizeClass = {
    small: 'h-8 w-8',
    medium: 'h-12 w-12',
    large: 'h-16 w-16',
  }[size];

  return (
    <img
      className={`rounded-full ${sizeClass}`}
      src={imageUrl}
      alt={altText}
    />
  );
};

export default Avatar;
