import { isExistingAddress } from '../api/nominatimLocation';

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

  const addressRegex = /^([0-9]+\s)?[\p{L}øæåØÆÅ0-9\s,.'-]+$/u;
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


/**
 * Validates an email address using a regex pattern.
 *
 * @param email - The email string to validate
 * @returns
 */
export const validateEmail = (email: string): boolean | undefined => {
  if (!email) {
    return undefined; // Return undefined if email is empty
  }
  // Basic regex pattern for email validation
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length >= 6 && email.length <= 40;
}


/**
 * Validates a verification code.
 *
 * @param code - The email string to validate
 * @returns
 */
export const validateCodeFormat = (code: string): boolean => {
  const uuidRegex = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
  return uuidRegex.test(code);
};

/**
 * Validates a name using a regex pattern.
 *
 * @param name - The name string to validate
 * @returns
 */
export const validateName = (name: string): boolean | undefined => {
  if (!name) {
    return undefined; // Return false if name is empty
  }
  // Basic regex pattern for email validation
  return /^[a-zæøåA-ZÆØÅ]+(?: [a-zæøåA-ZÆØÅ]+)*$/.test(name.trim());
}


const passwordRequirements = [
  { text: 'Minst 8 tegn', validate: (password: string) => password.length >= 8 },
  { text: 'Max 50 tegn', validate: (password: string) => password.length <= 50 },
  { text: 'Inneholder minst én liten bokstav', validate: (password: string) => /[a-z]/.test(password) },
  { text: 'Inneholder minst én stor bokstav', validate: (password: string) => /[A-Z]/.test(password) },
  { text: 'Inneholder minst ett spesialtegn', validate: (password: string) => /[!@#$%^&*(),.?":{}|<>_\-+=\\[\];'/~`]/.test(password) },
  { text: 'Inneholder minst ett tall', validate: (password: string) => /[0-9]/.test(password) }
];

/**
 * Validates a password against a set of requirements.
 *
 * @param password - The password string to validate
 * @returns An array of objects containing the requirement text and its validity
 */
export const validatePassword = (password: string) => {

  return passwordRequirements.map(requirement => ({
    text: requirement.text,
    isValid: requirement.validate(password)
  }));
};

export const validatePasswordFormat = (password: string): boolean => {
  // Basic regex pattern for password validation
  return /^[a-zA-Z0-9@#$!%^&*\-_]{8,50}$/.test(password);
}


export const validateRepeatPassword = (password: string, repeatPassword: string): boolean | undefined => {
  if (!repeatPassword) {
    return undefined; // Return false if either password is empty
  }
  return password === repeatPassword;
}
