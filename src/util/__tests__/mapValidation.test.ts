import { describe, test, expect } from 'vitest';

import { validateText, validateEndTime, validateLatitude,
   validateLongitude, validateRadius, validateStartTime} from '../mapValidation';

describe('ValidateText', () => {

  test('should validate text if not empty', () => {
    const text = 'Bla bla bla';

    const result = validateText(text, 'some field');

    expect(result.isValid).toBe(true);
    expect(result.errorMessage).toBe('');
  });

  test('should fail if text is empty', () => {
    const text = '';
    const field = 'field';

    const result = validateText(text, field);

    expect(result.isValid).toBe(false);
    expect(result.errorMessage).toBe(field + ' er tomt');
  });

  test('should fail if text is null', () => {
    const text = null;
    const field = 'field';

    const result = validateText(text, field );

    expect(result.isValid).toBe(false)
    expect(result.errorMessage).toBe(field + ' er tomt');
  });

  test('should fail if text is undefined', () => {
    const text = undefined;
    const field = 'field';

    const result = validateText(text, field );

    expect(result.isValid).toBe(false)
    expect(result.errorMessage).toBe(field + ' er tomt');
  });
});

describe('Validate time', () => {

  test('should validate end time if valid', () => {
    const startTime = new Date('2024-01-01T10:00:00');
    const endTime = new Date('2024-01-01T11:00:00');

    const result = validateEndTime(endTime, startTime)

    expect(result.isValid).toBe(true);
    expect(result.errorMessage).toBe('');
  });

  test('should fail if end time is same as or before start time if valid', () => {
    const endTime = new Date('2024-01-01T10:00:00');

    const result = validateEndTime(endTime, endTime)

    expect(result.isValid).toBe(false);
    expect(result.errorMessage).toBe('Sluttid må være etter starttid.');
  });

  test('should fail if end time is null', () => {
    const endTime = null;

    const result = validateEndTime(endTime, endTime)

    expect(result.isValid).toBe(false);
    expect(result.errorMessage).toBe('Sluttid må være en gyldig dato.');
  });

  test('should fail if end time is undefined', () => {
    const endTime = undefined;

    const result = validateEndTime(endTime, endTime)

    expect(result.isValid).toBe(false);
    expect(result.errorMessage).toBe('Sluttid må være en gyldig dato.');
  });

  test('should validate start time if valid', () => {
    const startTime = new Date('2024-01-01T10:00:00');

    const result = validateStartTime(startTime)

    expect(result.isValid).toBe(true);
    expect(result.errorMessage).toBe('');
  });

  test('should not validate start time if time is null', () => {
    const startTime = null;

    const result = validateStartTime(startTime)

    expect(result.isValid).toBe(false);
    expect(result.errorMessage).toBe('Starttid må være en gyldig dato.');
  });

  test('should not validate start time if time is undefiend', () => {
    const startTime = undefined;

    const result = validateStartTime(startTime)

    expect(result.isValid).toBe(false);
    expect(result.errorMessage).toBe('Starttid må være en gyldig dato.');
  });
});

describe('validateLatitude', () => {
  test('valid latitude in range', () => {
    expect(validateLatitude(65)).toEqual({ isValid: true, errorMessage: '' });
  });

  test('latitude below -57', () => {
    expect(validateLatitude(-60)).toEqual({
      isValid: false,
      errorMessage: 'Latitude må være mellom 57 og 71.5 for å ligge innenfor Norges grenser.',
    });
  });

  test('latitude above 71.5', () => {
    expect(validateLatitude(77)).toEqual({
      isValid: false,
      errorMessage: 'Latitude må være mellom 57 og 71.5 for å ligge innenfor Norges grenser.',
    });
  });

  test('latitude is null', () => {
    expect(validateLatitude(null)).toEqual({
      isValid: false,
      errorMessage: 'Latitude må være et tall.',
    });
  });

  test('latitude is NaN', () => {
    expect(validateLatitude(NaN)).toEqual({
      isValid: false,
      errorMessage: 'Latitude må være et tall.',
    });
  });
});

describe('validateLongitude', () => {
  test('valid longitude in range', () => {
    expect(validateLongitude(10)).toEqual({ isValid: true, errorMessage: '' });
  });

  test('longitude below 2', () => {
    expect(validateLongitude(-1)).toEqual({
      isValid: false,
      errorMessage: 'Longitude må være mellom 2 og 34 for å ligge innenfor Norges grenser.',
    });
  });

  test('longitude above 34', () => {
    expect(validateLongitude(35)).toEqual({
      isValid: false,
      errorMessage: 'Longitude må være mellom 2 og 34 for å ligge innenfor Norges grenser.',
    });
  });

  test('longitude is undefined', () => {
    expect(validateLongitude(undefined)).toEqual({
      isValid: false,
      errorMessage: 'Longitude må være et tall.',
    });
  });

  test('longitude is NaN', () => {
    expect(validateLongitude(NaN)).toEqual({
      isValid: false,
      errorMessage: 'Longitude må være et tall.',
    });
  });
});

describe('validateRadius', () => {
  test('valid radius', () => {
    expect(validateRadius(10)).toEqual({ isValid: true, errorMessage: '' });
  });

  test('radius is 0', () => {
    expect(validateRadius(0)).toEqual({
      isValid: false,
      errorMessage: 'Radius må være et tall.',
    });
  });

  test('radius is negative', () => {
    expect(validateRadius(-5)).toEqual({
      isValid: false,
      errorMessage: 'Radius må være større enn 0.',
    });
  });

  test('radius is null', () => {
    expect(validateRadius(null)).toEqual({
      isValid: false,
      errorMessage: 'Radius må være et tall.',
    });
  });

  test('radius is NaN', () => {
    expect(validateRadius(NaN)).toEqual({
      isValid: false,
      errorMessage: 'Radius må være et tall.',
    });
  });
});
