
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
    console.log('Fetching location by coordinates:', latitude, longitude);

    await delay(1000);

    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
      {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'Krisefikser (krisefikser@example.com)' // Replace with your contact info
        },
      }
    );

    if (!response.ok) {
      console.log('Error response:', response);
      throw new Error(`Error fetching location: ${response.statusText}`);
    }

    const data = await response.json();

    console.log('Response from getLocationByCoordinates:', data);

    // Extract the address from the response
    if (data && data.address) {
      return data.display_name; // Return the full address as a string
    } else {
      throw new Error('No address found for the given coordinates');
    }
  } catch (error) {
    console.error('Error fetching location by coordinates:', error);
    throw new Error('Error fetching location by coordinates');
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
    limit: '1',
  });

  // Add a delay to respect the rate limit
  await delay(2000);

  // Make the API request
  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?${params.toString()}`,
    {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'User-Agent': 'Krisefikser (krisefikser@example.com)', // Replace with your contact info
      },
    }
  );

  const data = await response.json();

  // If we get at least one result, the address likely exists
  return Array.isArray(data) && data.length > 0;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Fetches the location based on the provided address.
 */
export async function getCoordinatesFromAddress(address:string):
  Promise<{
  latitude: number,
  longitude: number
}> {
  try{
    console.log('Fetching coordinates for address:', address);

    const params = new URLSearchParams({
      q: address,
      format: 'json',
      addressdetails: '1',
      limit: '1',
    });

    await delay(1000);

    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?${params.toString()}`,
      {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'User-Agent': 'Krisefikser (krisefikser@example.com)', // Replace with your contact info
        },
      }
    );

    if (!response.ok) {
      console.log('Error response:', response);
      throw new Error(`Error fetching location: ${response.statusText}`);
    }

    const data = await response.json();

    console.log('Response from getCoordinatesFromAddress:', data[0]);

    // Extract the latitude and longitude from the response
    if (data && data[0]) {
      return {
        latitude: parseFloat(data[0].lat),
        longitude: parseFloat(data[0].lon),
      };
    } else {
      throw new Error('No coordinates found for the given address');
    }
  } catch (error) {
    console.error('Error fetching coordinates from address:', error);
    throw new Error('Error fetching coordinates from address');
  }
}

