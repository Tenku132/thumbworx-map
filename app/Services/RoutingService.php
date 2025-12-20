<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class RoutingService
{
    public function route(
        float $fromLat,
        float $fromLng,
        float $toLat,
        float $toLng
    ): ?array {
        $url = sprintf(
            'https://router.project-osrm.org/route/v1/driving/%f,%f;%f,%f',
            $fromLng,
            $fromLat,
            $toLng,
            $toLat
        );

        $response = Http::timeout(5)->get($url, [
            'overview' => 'full',
            'geometries' => 'geojson',
        ]);

        if (!$response->successful()) {
            return null;
        }

        $data = $response->json();

        if (empty($data['routes'])) {
            return null;
        }

        $route = $data['routes'][0];

        return [
            // OSRM returns [lng, lat]
            'geometry' => $route['geometry']['coordinates'],
            'distance' => $route['distance'],
            'duration' => $route['duration'],
        ];
    }
}
