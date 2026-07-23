/**
 * API client for Kato operations
 */

const API_BASE = "/api/kato";

export async function fetchKatos({
  limit = 100,
  offset = 0,
  includeListings = false,
} = {}) {
  try {
    const params = new URLSearchParams({
      limit: limit.toString(),
      offset: offset.toString(),
    });

    if (includeListings) {
      params.set("includeListings", "true");
    }

    const response = await fetch(`${API_BASE}?${params}`);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.error || `HTTP error! status: ${response.status}`,
      );
    }

    const contentType = response.headers.get("content-type");
    if (!contentType?.includes("application/json")) {
      throw new Error("Server returned non-JSON response");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching katos:", error);
    return {
      success: false,
      error: error.message || "Failed to fetch katos",
    };
  }
}

export async function createKato(katoData) {
  try {
    const response = await fetch(API_BASE, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(katoData),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to create kato");
    }

    return result;
  } catch (error) {
    console.error("Error creating kato:", error);
    return {
      success: false,
      error: error.message || "Failed to create kato",
    };
  }
}

export async function updateKato(id, katoData) {
  try {
    const response = await fetch(`${API_BASE}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(katoData),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to update kato");
    }

    return result;
  } catch (error) {
    console.error("Error updating kato:", error);
    return {
      success: false,
      error: error.message || "Failed to update kato",
    };
  }
}
