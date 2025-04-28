/**
 * Validates an address using regex pattern matching and optionally verifies its existence
 * through OpenStreetMap's Nominatim API.
 *
 * @param address - The address string to validate
 * @param options - Optional configuration parameters
 * @returns Promise resolving to a boolean indicating if address is valid
 */
interface ValidationOptions {
  verifyExists?: boolean;  // Whether to verify address existence via API
  timeout?: number;        // API request timeout in milliseconds
}

export const validateAddress = async (
  address: string,
  options: ValidationOptions = { verifyExists: true, timeout: 5000 }
): Promise<boolean> => {
  // Skip validation if address is empty
  if (!address || address.trim() === '') {
    return false;
  }

  // Basic regex pattern for address validation
  // This pattern checks for:
  // - Street number and name
  // - Optional apartment/unit number
  // - City, state/province, and postal code

  const addressRegex = /^([0-9]+\s)?[A-Za-zøæåØÆÅ0-9\s,.'-]+$/;
  const isFormatValid = addressRegex.test(address);

  if (!isFormatValid) {
    console.error('Address format is invalid:', address);
    return false;
  }

  // If we don't need to verify existence, return the regex result
  if (!options.verifyExists) {
    console.log('Address format is valid, but existence verification is skipped.');
    return true;
  }

  // Verify address exists using OpenStreetMap's Nominatim API
  try {
    // Create AbortController for timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), options.timeout);

    // Prepare the query parameters
    const params = new URLSearchParams({
      q: address,
      format: 'json',
      addressdetails: '1',
      limit: '1'
    });
    console.log('OpenStreetMap API request:', `https://nominatim.openstreetmap.org/search?${params.toString()}`);;
    // Make the API request
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?${params.toString()}`,
      {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'Address Validator (your-email@example.com)' // Replace with your contact info
        },
        signal: controller.signal
      }
    );

    // Clear the timeout since the request completed
    clearTimeout(timeoutId);

    // Process the response
    if (!response.ok) {
      console.error('OpenStreetMap API error:', response.statusText);
      return isFormatValid; // Fall back to regex validation
    }
    console.log('OpenStreetMap API response:', response);
    const data = await response.json();

    // If we get at least one result, the address likely exists
    return Array.isArray(data) && data.length > 0;

  } catch (error) {
    // Handle fetch errors (network issues, timeouts, etc.)
    console.error('Address validation error:', error);
    return isFormatValid; // Fall back to regex validation
  }
};

// Example usage:
// watch(address, async (newValue) => {
//   isAddressValid.value = await validateAddress(newValue);
// });
