import React from 'react';

interface GalleryProps {
  images: { src: string; alt: string }[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <div className="gallery grid grid-cols-3 gap-4">
      {images.map((image, index) => (
        <img key={index} src={image.src} alt={image.alt} className="gallery-image w-full h-auto" />
      ))}
    </div>
  );
};

export default Gallery;
