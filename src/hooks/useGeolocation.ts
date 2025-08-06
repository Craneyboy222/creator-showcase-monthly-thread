import { useState, useEffect } from 'react';

interface GeolocationPosition {
  latitude: number;
  longitude: number;
}

function useGeolocation(): GeolocationPosition | null {
  const [position, setPosition] = useState<GeolocationPosition | null>(null);

  useEffect(() => {
    const geoSuccess = (pos: GeolocationPosition) => {
      setPosition({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude
      });
    };

    const geoError = (error: GeolocationPositionError) => {
      console.error('Geolocation error: ', error.message);
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(geoSuccess, geoError);
    }
  }, []);

  return position;
}

export default useGeolocation;