import { useState, useEffect, useCallback } from "react";
import { fetchKatos as fetchKatosAPI } from "@/lib/api/kato";

/**
 * Custom hook for managing katos data
 */
export function useKatos() {
  const [katos, setKatos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchKatos = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const result = await fetchKatosAPI({ includeListings: true });

      if (result.success) {
        // Handle both nested and flat response structures
        const katosData = Array.isArray(result.data)
          ? result.data
          : result.data?.data || [];
        setKatos(katosData);
      } else {
        setError(result.error || "Failed to fetch katos");
        setKatos([]);
      }
    } catch (err) {
      console.error("Error fetching katos:", err);
      setError(err.message || "Failed to fetch katos");
      setKatos([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchKatos();
  }, [fetchKatos]);

  return {
    katos,
    isLoading,
    error,
    refetch: fetchKatos,
  };
}
