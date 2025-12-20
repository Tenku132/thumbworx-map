export interface MapRoute {
    id: number;
    from_address: string;
    to_address: string;
    from_lat: number;
    from_lng: number;
    to_lat: number;
    to_lng: number;
    geometry: [number, number][];
    distance: number | null;
    duration: number | null;
}
