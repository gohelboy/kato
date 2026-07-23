/**
 * API client for fish listing operations
 */

export async function fetchFishListings(katoId) {
  try {
    const response = await fetch(`/api/kato/${katoId}/listings`);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.error || `HTTP error! status: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching fish listings:", error);
    return {
      success: false,
      error: error.message || "Failed to fetch fish listings",
    };
  }
}

export async function createFishListing(katoId, listingData) {
  try {
    const response = await fetch(`/api/kato/${katoId}/listings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(listingData),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to create fish listing");
    }

    return result;
  } catch (error) {
    console.error("Error creating fish listing:", error);
    return {
      success: false,
      error: error.message || "Failed to create fish listing",
    };
  }
}

export async function updateFishListing(id, listingData) {
  try {
    const response = await fetch(`/api/listings/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(listingData),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to update fish listing");
    }

    return result;
  } catch (error) {
    console.error("Error updating fish listing:", error);
    return {
      success: false,
      error: error.message || "Failed to update fish listing",
    };
  }
}

export async function deleteFishListing(id) {
  try {
    const response = await fetch(`/api/listings/${id}`, {
      method: "DELETE",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to delete fish listing");
    }

    return result;
  } catch (error) {
    console.error("Error deleting fish listing:", error);
    return {
      success: false,
      error: error.message || "Failed to delete fish listing",
    };
  }
}
