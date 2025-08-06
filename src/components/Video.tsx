import React from 'react';
import PropTypes from 'prop-types';

interface VideoProps {
  src: string;
  className?: string;
  controls?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
}

const Video: React.FC<VideoProps> = ({ src, className, controls = true, autoPlay = false, loop = false }) => {
  return (
    <video 
      src={src} 
      className={`w-full ${className}`} 
      controls={controls} 
      autoPlay={autoPlay} 
      loop={loop} 
      aria-label="video content"
    />
  );
};

Video.propTypes = {
  src: PropTypes.string.isRequired,
  className: PropTypes.string,
  controls: PropTypes.bool,
  autoPlay: PropTypes.bool,
  loop: PropTypes.bool,
};

export default Video;