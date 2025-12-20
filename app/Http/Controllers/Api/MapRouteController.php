<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MapRoute;
use App\Services\GeocodingService;
use App\Services\RoutingService;
use Illuminate\Http\Request;

class MapRouteController extends Controller
{
    /**
     * List routes for the authenticated user
     */
    public function index()
    {
        return MapRoute::where('user_id', auth()->id())
            ->latest()
            ->get();
    }

    /**
     * Store a new route
     */
    public function store(
        Request $request,
        GeocodingService $geocoder,
        RoutingService $router
    ) {
        $request->validate([
            'from_address' => 'required|string',
            'to_address'   => 'required|string',
        ]);

        $from = $geocoder->geocode($request->from_address);
        $to   = $geocoder->geocode($request->to_address);

        if (!$from || !$to) {
            return response()->json(['message' => 'Failed to geocode'], 422);
        }

        $routeData = $router->route(
            $from['lat'],
            $from['lng'],
            $to['lat'],
            $to['lng']
        );

        if (!$routeData) {
            return response()->json(['message' => 'Failed to calculate route'], 422);
        }

        $route = MapRoute::create([
            'user_id'      => auth()->id(),
            'from_address' => $request->from_address,
            'to_address'   => $request->to_address,
            'from_lat'     => $from['lat'],
            'from_lng'     => $from['lng'],
            'to_lat'       => $to['lat'],
            'to_lng'       => $to['lng'],
            'geometry'     => $routeData['geometry'],
            'distance'     => $routeData['distance'],
            'duration'     => $routeData['duration'],
        ]);

        return response()->json($route);
    }

    /**
     * Update route
     */
    public function update(
        Request $request,
        MapRoute $mapRoute,
        GeocodingService $geocoder,
        RoutingService $router
    ) {
        // 🔐 Ensure ownership
        if ($mapRoute->user_id !== auth()->id()) {
            abort(403);
        }

        $request->validate([
            'from_address' => 'required|string',
            'to_address'   => 'required|string',
        ]);

        $from = $geocoder->geocode($request->from_address);
        $to   = $geocoder->geocode($request->to_address);

        if (!$from || !$to) {
            return response()->json(['message' => 'Failed to geocode'], 422);
        }

        $routeData = $router->route(
            $from['lat'],
            $from['lng'],
            $to['lat'],
            $to['lng']
        );

        if (!$routeData) {
            return response()->json(['message' => 'Failed to calculate route'], 422);
        }

        $mapRoute->update([
            'from_address' => $request->from_address,
            'to_address'   => $request->to_address,
            'from_lat'     => $from['lat'],
            'from_lng'     => $from['lng'],
            'to_lat'       => $to['lat'],
            'to_lng'       => $to['lng'],
            'geometry'     => $routeData['geometry'],
            'distance'     => $routeData['distance'],
            'duration'     => $routeData['duration'],
        ]);

        return response()->json($mapRoute);
    }

    /**
     * Delete route
     */
    public function destroy(MapRoute $mapRoute)
    {
        if ($mapRoute->user_id !== auth()->id()) {
            abort(403);
        }

        $mapRoute->delete();

        return response()->json(['message' => 'Route deleted']);
    }

    /**
     * Bulk delete
     */
    public function bulkDestroy(Request $request)
    {
        $request->validate(['ids' => 'required|array']);

        MapRoute::where('user_id', auth()->id())
            ->whereIn('id', $request->ids)
            ->delete();

        return response()->json(['message' => 'Routes deleted']);
    }
}
