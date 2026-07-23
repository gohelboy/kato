/**
 * API client for Kato operations
 */

const API_BASE = "/api/kato";

/**
 * Fetch all katos
 * @param {Object} options - Query options
 * @param {number} options.limit - Maximum number of katos to fetch
 * @param {number} options.offset - Offset for pagination
 * @returns {Promise<{success: boolean, data?: Array, error?: string}>}
 */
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
        errorData.error || `HTTP error! status: ${response.status}`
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

/**
 * Fetch a single kato by ID
 * @param {string} id - Kato ID
 * @returns {Promise<{success: boolean, data?: Object, error?: string}>}
 */
export async function fetchKatoById(id) {
  try {
    const response = await fetch(`${API_BASE}/${id}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching kato:", error);
    return {
      success: false,
      error: error.message || "Failed to fetch kato",
    };
  }
}

/**
 * Create a new kato
 * @param {Object} katoData - Kato data
 * @returns {Promise<{success: boolean, data?: Object, error?: string}>}
 */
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

/**
 * Update an existing kato
 * @param {string} id - Kato ID
 * @param {Object} katoData - Updated kato data
 * @returns {Promise<{success: boolean, data?: Object, error?: string}>}
 */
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

/**
 * Delete a kato
 * @param {string} id - Kato ID
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function deleteKato(id) {
  try {
    const response = await fetch(`${API_BASE}/${id}`, {
      method: "DELETE",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to delete kato");
    }

    return result;
  } catch (error) {
    console.error("Error deleting kato:", error);
    return {
      success: false,
      error: error.message || "Failed to delete kato",
    };
  }
}
