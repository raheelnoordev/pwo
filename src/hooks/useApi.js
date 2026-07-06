import { useState, useEffect } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

/**
 * Reusable API fetching hook.
 * @param {string} endpoint  - e.g. '/public/blogs'
 * @param {any[]}  deps      - extra dependencies to re-fetch on change
 */
export function useApi(endpoint, deps = []) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch(`${API_BASE}${endpoint}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (!cancelled) {
          setData(json.success ? (json.data ?? []) : []);
          if (!json.success) setError(json.message || 'Unknown error');
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint, ...deps]);

  return { data, loading, error };
}

/** Build a full URL for an uploaded file path like '/uploads/blogs/img.jpg' */
export function uploadsUrl(filePath) {
  if (!filePath) return null;
  if (filePath.startsWith('http')) return filePath;
  const cleanPath = filePath.startsWith('/') ? filePath : `/${filePath}`;
  const base = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
  return `${base}${cleanPath}`;
}
