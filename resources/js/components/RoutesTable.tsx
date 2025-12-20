import React, { useState } from 'react';
import { MapRoute } from '@/types/map-route';

interface RoutesTableProps {
  routes: MapRoute[];
  selectedRouteId?: number | null;
  onSelect?: (id: number) => void;
  onEdit: (route: MapRoute) => void;
  onDelete: (id: number) => void;
  onBulkDelete: (ids: number[]) => void;
}

const RoutesTable: React.FC<RoutesTableProps> = ({
  routes,
  selectedRouteId,
  onSelect,
  onEdit,
  onDelete,
  onBulkDelete,
}) => {
  const [selected, setSelected] = useState<number[]>([]);

  const toggle = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setSelected(
      selected.length === routes.length ? [] : routes.map((r) => r.id)
    );
  };

  const handleBulkDelete = () => {
    if (selected.length === 0) return;
    onBulkDelete(selected);
    setSelected([]);
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <h2 className="font-semibold">Saved Routes</h2>
        <button
          onClick={handleBulkDelete}
          disabled={selected.length === 0}
          className="text-sm bg-red-600 text-white px-3 py-1 rounded disabled:opacity-50"
        >
          Delete Selected
        </button>
      </div>

      <table className="min-w-full border">
        <thead className="bg-gray-100 dark:bg-gray-800">
          <tr>
            <th className="p-2 border">
              <input
                type="checkbox"
                checked={selected.length === routes.length && routes.length > 0}
                onChange={toggleAll}
              />
            </th>
            <th className="p-2 border">From</th>
            <th className="p-2 border">To</th>
            <th className="p-2 border">Distance</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {routes.map((route) => (
            <tr
              key={route.id}
              onClick={() => onSelect?.(route.id)}
              className={`cursor-pointer ${
                selectedRouteId === route.id
                  ? 'bg-blue-50 dark:bg-blue-900/30'
                  : ''
              }`}
            >
              <td className="p-2 border text-center">
                <input
                  type="checkbox"
                  checked={selected.includes(route.id)}
                  onChange={(e) => {
                    e.stopPropagation();
                    toggle(route.id);
                  }}
                />
              </td>

              <td className="p-2 border">{route.from_address}</td>
              <td className="p-2 border">{route.to_address}</td>
              <td className="p-2 border">
                {route.distance
                  ? `${(route.distance / 1000).toFixed(2)} km`
                  : '—'}
              </td>

              <td className="p-2 border space-x-2">
                <button
                  disabled={selected.length > 0}
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(route);
                  }}
                  className={
                    selected.length > 0
                      ? 'text-gray-400 cursor-not-allowed'
                      : 'text-blue-600 hover:underline'
                  }
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}

          {routes.length === 0 && (
            <tr>
              <td colSpan={5} className="p-4 text-center text-gray-500">
                No routes yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default RoutesTable;
