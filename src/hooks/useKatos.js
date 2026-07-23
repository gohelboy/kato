import { useState, useEffect, useCallback } from "react";
import { fetchKatos as fetchKatosAPI } from "@/lib/api/kato";

export function useKatos() {
  const [katos, setKatos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadKatos = useCallback(async () => {
    setIsLoading(true);
    const result = await fetchKatosAPI({ includeListings: true });

    if (result.success) {
      const katosData = Array.isArray(result.data)
        ? result.data
        : result.data?.data || [];
      setKatos(katosData);
    } else {
      console.error("Error fetching katos:", result.error);
      setKatos([]);
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadKatos();
  }, [loadKatos]);

  return { katos, isLoading };
}
