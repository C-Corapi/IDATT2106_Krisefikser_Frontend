/**
 * Validation functions for Marker and Event data
 */

export interface ValidationResult {
  isValid: boolean;
  errorMessage: string;
}

// Validator for text (not empty)
export const validateText = (value: string | null | undefined, fieldName: string): ValidationResult => {
  if (!value || value.trim().length === 0) {
    return { isValid: false, errorMessage: `${fieldName} er tomt` };
  }
  return { isValid: true, errorMessage: '' };
};

// Validator for latitude
export const validateLatitude = (latitude: number | null | undefined): ValidationResult => {
  if (typeof latitude !== 'number' || isNaN(latitude)) {
    return { isValid: false, errorMessage: 'Latitude må være et tall.' };
  }
  if (latitude < 57 || latitude > 71.5) {
    return {
      isValid: false,
      errorMessage: 'Latitude må være mellom 57 og 71.5 for å ligge innenfor Norges grenser.'
    };
  }
  return { isValid: true, errorMessage: '' };
};

// Validator for longitude
export const validateLongitude = (longitude: number | null | undefined): ValidationResult => {
  if (typeof longitude !== 'number' || isNaN(longitude)) {
    return { isValid: false, errorMessage: 'Longitude må være et tall.' };
  }
  if (longitude < 2 || longitude > 34) {
    return {
      isValid: false,
      errorMessage: 'Longitude må være mellom 2 og 34 for å ligge innenfor Norges grenser.'
    };
  }
  return { isValid: true, errorMessage: '' };
};

// Validator for radius (must be a positive number)
export const validateRadius = (radius: number | null | undefined): ValidationResult => {
  if (!radius || isNaN(radius)) {
    console.log('Radius:', radius);
    return { isValid: false, errorMessage: 'Radius må være et tall.' };
  }
  if (radius <= 0) {
    return { isValid: false, errorMessage: 'Radius må være større enn 0.' };
  }
  return { isValid: true, errorMessage: '' };
};

// Validator for start time (must be a valid Date)
export const validateStartTime = (startTime: string | Date | null | undefined): ValidationResult => {
  const date = typeof startTime === 'string' ? new Date(startTime) : startTime;

  if (!(date instanceof Date) || isNaN(date.getTime())) {
    console.log('validator:', startTime);
    return { isValid: false, errorMessage: 'Starttid må være en gyldig dato.' };
  }

  return { isValid: true, errorMessage: '' };
};

// Validator for end time (must be a valid Date and after startTime)
export const validateEndTime = (
  endTime: string | Date | null | undefined,
  startTime: string | Date | null | undefined
): ValidationResult => {
  const parsedEnd = typeof endTime === 'string' ? new Date(endTime) : endTime;
  const parsedStart = typeof startTime === 'string' ? new Date(startTime) : startTime;

  if (!(parsedEnd instanceof Date) || isNaN(parsedEnd.getTime())) {
    return { isValid: false, errorMessage: 'Sluttid må være en gyldig dato.' };
  }

  if (
    parsedStart instanceof Date &&
    !isNaN(parsedStart.getTime()) &&
    parsedEnd <= parsedStart
  ) {
    return { isValid: false, errorMessage: 'Sluttid må være etter starttid.' };
  }

  return { isValid: true, errorMessage: '' };
};

