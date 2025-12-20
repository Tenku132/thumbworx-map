import React, { useEffect, useState } from 'react';

interface RouteFormProps {
  onSubmit: (from: string, to: string) => Promise<void> | void;
  initialFrom?: string;
  initialTo?: string;
  isEditing?: boolean;
  onCancelEdit?: () => void;
}

const RouteForm: React.FC<RouteFormProps> = ({
  onSubmit,
  initialFrom = '',
  initialTo = '',
  isEditing = false,
  onCancelEdit,
}) => {
  const [from, setFrom] = useState(initialFrom);
  const [to, setTo] = useState(initialTo);
  const [loading, setLoading] = useState(false);

  // Sync form when editing target changes
  useEffect(() => {
    setFrom(initialFrom);
    setTo(initialTo);
  }, [initialFrom, initialTo]);

  // Reset form when exiting edit mode
  useEffect(() => {
    if (!isEditing) {
      setFrom('');
      setTo('');
    }
  }, [isEditing]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!from.trim() || !to.trim()) return;

    try {
      setLoading(true);
      await onSubmit(from.trim(), to.trim());
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="From location"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="border rounded px-3 py-2 flex-1"
          disabled={loading}
        />

        <input
          type="text"
          placeholder="To location"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="border rounded px-3 py-2 flex-1"
          disabled={loading}
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {isEditing ? 'Update Route' : 'Add Route'}
        </button>

        {isEditing && onCancelEdit && (
          <button
            type="button"
            onClick={() => {
              setFrom('');
              setTo('');
              onCancelEdit();
            }}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default RouteForm;
