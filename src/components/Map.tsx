
// import mapboxgl from '!mapbox-gl'; // eslint-disable-line import/no-webpack-loader-syntax
import * as mapboxgl from 'mapbox-gl';
import useMap from '../hooks/useVideoMap';

const accessToken = process.env.REACT_APP_MAPBOX_ACCESS_TOKEN;

if (!accessToken) {
  console.error('CRITICAL: REACT_APP_MAPBOX_ACCESS_TOKEN is missing. Map functionality will not work.');
} else {
  (mapboxgl as any).accessToken = accessToken;
}



export const Map: React.FC = () => {

  const {
    mapContainer,
    elevation,
    distance
  } = useMap();


  return (
    <>
      <div className='widget-text-container'>
        {elevation > 0 && <p>Elevation: {elevation} m</p>}
        {distance > 0 && <p>Distance: {distance} km</p>}
      </div>
      <div ref={mapContainer} className="map-container" />

    </>
  );
}

export default Map;


