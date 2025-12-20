import { Head } from '@inertiajs/react';
import React, { useEffect, useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import Map from '@/components/Map';
import RouteForm from '@/components/RouteForm';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import axios from 'axios';
import RoutesTable from '@/components/RoutesTable';

import { MapRoute } from '@/types/map-route';


const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: dashboard().url },
];

export default function Dashboard() {
    const selectRoute = (id: number | null) => {
    setSelectedRouteId(id);
    };
    const [routes, setRoutes] = useState<MapRoute[]>([]);
    const [loading, setLoading] = useState(true);

    const [editingRoute, setEditingRoute] = useState<MapRoute | null>(null);
    const [selectedRouteId, setSelectedRouteId] = useState<number | null>(null);

    // Fetch routes
    const fetchRoutes = async () => {
        try {
            const { data } = await axios.get('/map-routes');
            setRoutes(data);
        } catch (error) {
            console.error('Failed to fetch routes', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRoutes();
    }, []);

    // CREATE
    const handleAddRoute = async (from: string, to: string) => {
        const { data } = await axios.post('/map-routes', {
            from_address: from,
            to_address: to,
        });

        setRoutes((prev) => [...prev, data]);
        setSelectedRouteId(data.id);
    };

    // UPDATE
    const handleUpdateRoute = async (from: string, to: string) => {
        if (!editingRoute) return;

        const { data } = await axios.put(`/map-routes/${editingRoute.id}`, {
            from_address: from,
            to_address: to,
        });

        setRoutes((prev) =>
            prev.map((r) => (r.id === data.id ? data : r))
        );

        setEditingRoute(null);
        selectRoute(data.id);
    };

    // DELETE
    const handleDeleteRoute = async (id: number) => {
        await axios.delete(`/map-routes/${id}`);

        setRoutes((prev) => prev.filter((r) => r.id !== id));

        if (selectedRouteId === id) {
            selectRoute(null);
        }
    };

    // BULK DELETE
    const handleBulkDelete = async (ids: number[]) => {
        await axios.post('/map-routes/bulk-delete', { ids });
        setRoutes((prev) => prev.filter((r) => !ids.includes(r.id)));
        setSelectedRouteId(null);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="flex h-full flex-col gap-4 overflow-x-auto rounded-xl p-4">

                {/* Route form (Add / Edit) */}
                <RouteForm
                    onSubmit={editingRoute ? handleUpdateRoute : handleAddRoute}
                    initialFrom={editingRoute?.from_address}
                    initialTo={editingRoute?.to_address}
                    isEditing={!!editingRoute}
                    onCancelEdit={() => setEditingRoute(null)}
                />

                {/* Map */}
                <div className="relative h-[60vh] flex-shrink-0 overflow-hidden rounded-xl">

                    <Map
                        routes={routes}
                        selectedRouteId={selectedRouteId}
                    />
                </div>

                {/* Routes table */}
                <RoutesTable
                    routes={routes}
                    selectedRouteId={selectedRouteId}
                    onSelect={selectRoute}
                    onEdit={(route) => setEditingRoute(route)}
                    onDelete={handleDeleteRoute}
                    onBulkDelete={handleBulkDelete}
                />

                {!loading && routes.length === 0 && (
                    <p className="text-center text-gray-500">
                        No routes yet
                    </p>
                )}
            </div>
        </AppLayout>
    );
}
