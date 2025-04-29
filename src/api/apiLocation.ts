
const baseURL = 'https://nominatim.openstreetmap.org/search?';

/**
 * Fetches the location based on the provided address.
 *
 * @param latitude
 * @param longitude
 * @returns
 */
export async function getLocationByCoordinates(
  latitude: number,
  longitude: number
): Promise<string> {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?latitude=${latitude}&longitude=${longitude}`
    );
    return response.json();
  } catch (error) {
    throw new Error("Error fetching location by coordinates");
  }
}


/**
 *  Fetches the location based on the provided address.
 *
 * @param address
 * @returns
 */
export async function isExistingAddress(address: string): Promise<boolean> {
  // Prepare the query parameters
  const params = new URLSearchParams({
    q: address,
    format: 'json',
    addressdetails: '1',
    limit: '1'
  });
  // Make the API request
  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?${params.toString()}`,
    {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'Krisefikser (krisefikser@example.com)' // Replace with your contact info
      },
    }
  );
  const data = await response.json();

  // If we get at least one result, the address likely exists
  return Array.isArray(data) && data.length > 0;
}
