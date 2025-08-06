import React from 'react';
import PropTypes from 'prop-types';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom = 10, className }) => {
  return (
    <div 
      className={`map-container ${className}`} 
      role="application" 
      aria-label="map"
    >
      {/* Map integration using Google Maps API or similar */}
      <p>Map Placeholder - Lat: {latitude}, Lng: {longitude}, Zoom: {zoom}</p>
    </div>
  );
};

Map.propTypes = {
  latitude: PropTypes.number.isRequired,
  longitude: PropTypes.number.isRequired,
  zoom: PropTypes.number,
  className: PropTypes.string,
};

export default Map;