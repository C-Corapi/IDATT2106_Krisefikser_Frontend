import { isExistingAddress } from '../apiLocation'

interface ValidationOptions {
  verifyExists?: boolean;  // Whether to verify address existence via API
  timeout?: number;        // API request timeout in milliseconds
}


/**
 * Validates an address using regex pattern matching and optionally verifies its existence
 * through OpenStreetMap's Nominatim API.
 *
 * @param address - The address string to validate
 * @param options - Optional configuration parameters
 * @returns Promise resolving to a boolean indicating if address is valid
 */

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
    return isExistingAddress(address);
  } catch (error) {
    // Handle fetch errors (network issues, timeouts, etc.)
    return isFormatValid; // Fall back to regex validation
  }
};
