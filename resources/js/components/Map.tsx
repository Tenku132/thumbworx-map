import React, { useMemo, useEffect, useRef } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Popup,
  useMap,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapRoute } from '@/types/map-route';

interface MapProps {
  routes: MapRoute[];
  selectedRouteId?: number | null;
  onSelectRoute?: (id: number) => void;
}

const formatDistance = (meters: number | null) =>
  meters ? `${(meters / 1000).toFixed(2)} km` : '—';

const formatDuration = (seconds: number | null) =>
  seconds ? `${Math.round(seconds / 60)} min` : '—';

// Default Leaflet marker icon
const DefaultMarkerIcon = L.icon({
  iconRetinaUrl: new URL(
    'leaflet/dist/images/marker-icon-2x.png',
    import.meta.url
  ).toString(),
  iconUrl: new URL(
    'leaflet/dist/images/marker-icon.png',
    import.meta.url
  ).toString(),
  shadowUrl: new URL(
    'leaflet/dist/images/marker-shadow.png',
    import.meta.url
  ).toString(),
});

// Auto-zoom controller
function MapController({
  routes,
  selectedRouteId,
}: {
  routes: MapRoute[];
  selectedRouteId?: number | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (!selectedRouteId) return;

    const route = routes.find((r) => r.id === selectedRouteId);
    if (!route) return;

    const bounds = L.latLngBounds([]);
    bounds.extend([route.from_lat, route.from_lng]);
    bounds.extend([route.to_lat, route.to_lng]);

    route.geometry?.forEach(([lng, lat]) => {
      bounds.extend([lat, lng]);
    });

    map.flyToBounds(bounds, {
      padding: [50, 50],
      duration: 0.8,
    });
  }, [selectedRouteId, routes, map]);

  return null;
}

const Map: React.FC<MapProps> = ({
  routes,
  selectedRouteId,
  onSelectRoute,
}) => {
  const markerRefs = useRef<Record<number, L.Marker | null>>({});

  // Auto-open popup when selection changes
  useEffect(() => {
    if (!selectedRouteId) return;

    const marker = markerRefs.current[selectedRouteId];
    if (marker) {
      marker.openPopup();
    }
  }, [selectedRouteId]);

  const center: [number, number] = useMemo(() => {
    return routes.length
      ? [routes[0].from_lat, routes[0].from_lng]
      : [14.5995, 120.9842]; // Manila fallback
  }, [routes]);

  return (
    <MapContainer
      center={center}
      zoom={13}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap contributors"
      />

      <MapController routes={routes} selectedRouteId={selectedRouteId} />

      {routes.map((route) => (
        <React.Fragment key={route.id}>
          {/* FROM marker (popup lives here) */}
          <Marker
            position={[route.from_lat, route.from_lng]}
            icon={DefaultMarkerIcon}
            ref={(marker) => {
              markerRefs.current[route.id] = marker;
            }}
          >
            <Popup>
              <div className="space-y-1">
                <div>
                  <strong>From:</strong> {route.from_address}
                </div>
                <div>
                  <strong>To:</strong> {route.to_address}
                </div>
                <div>
                  <strong>Distance:</strong>{' '}
                  {formatDistance(route.distance)}
                </div>
                <div>
                  <strong>Duration:</strong>{' '}
                  {formatDuration(route.duration)}
                </div>
              </div>
            </Popup>
          </Marker>

          {/* TO marker */}
          <Marker
            position={[route.to_lat, route.to_lng]}
            icon={DefaultMarkerIcon}
          />

          {/* Route polyline */}
          {route.geometry && (
            <Polyline
              positions={route.geometry.map(([lng, lat]) => [lat, lng])}
              pathOptions={{
                color: route.id === selectedRouteId ? 'red' : 'blue',
                weight: route.id === selectedRouteId ? 6 : 4,
              }}
              eventHandlers={{
                click: () => {
                  onSelectRoute?.(route.id);
                },
              }}
            />
          )}
        </React.Fragment>
      ))}
    </MapContainer>
  );
};

export default Map;
