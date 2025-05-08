import { describe, test, expect, vi } from 'vitest';
import { validatePassword, validateRepeatPassword ,
  validateEmail, validateName, validateAddress,
   validateCodeFormat} from '../inputValidation';
import * as addressService from '../../api/nominatimLocation';



describe('validatePassword', () => {
  test('should validate a fully correct password', () => {
    const password = 'Password1!';
    const results = validatePassword(password);

    expect(results.every(req => req.isValid)).toBe(true);
  });

  test('should fail all validations for an empty password', () => {
    const password = '';
    const results = validatePassword(password);

    expect(results.every(req => req.isValid)).toBe(false);
  });

  test('should fail specific rules for a short lowercase-only password', () => {
    const password = 'abc';
    const results = validatePassword(password);

    expect(results[0].isValid).toBe(false); // Min 8 chars
    expect(results[1].isValid).toBe(true);  // Max 50 chars
    expect(results[2].isValid).toBe(true);  // Has lowercase
    expect(results[3].isValid).toBe(false); // No uppercase
    expect(results[4].isValid).toBe(false); // No special char
    expect(results[5].isValid).toBe(false); // No number
  });

  test('should fail only missing special character', () => {
    const password = 'Abcdefg1';
    const results = validatePassword(password);

    expect(results[0].isValid).toBe(true);
    expect(results[1].isValid).toBe(true);
    expect(results[2].isValid).toBe(true);
    expect(results[3].isValid).toBe(true);
    expect(results[4].isValid).toBe(false);
    expect(results[5].isValid).toBe(true);
  });

  test('should not fail matching repeat password', () => {
    const password = 'Password1!';

    const result = validateRepeatPassword(password, password);

    expect(result).toBe(true);
  })

  test('should fail non matching repeat password', () => {
    const password = 'Password1!';
    const repeatPassword = 'Password';

    const result = validateRepeatPassword(password, repeatPassword);

    expect(result).toBe(false);
  })
});

describe('validateFields', () => {

  test('should not fail email if valid', () => {
    const email = 'example@test.no';

    const result = validateEmail(email);

    expect(result).toBe(true);
  });

  test('should fail email if empty', () => {
    const email = '';

    const result = validateEmail(email);

    expect(result).toBe(undefined);

  });

  test('should fail email if invalid format', () => {
    const email = 'test.no';

    const result = validateEmail(email);

    expect(result).toBe(false);

  });

  test('should not fail name if valid', () => {
    const name = 'Ola Normann';

    const result = validateName(name);

    expect(result).toBe(true);
  });

  test('should fail name if empty', () => {
    const name = '';

    const result = validateName(name);

    expect(result).toBe(undefined);

  });

  test('should fail name if invalid', () => {
    const name = 'Ola12 12';

    const result = validateName(name);

    expect(result).toBe(false);
  });

  test('should not fail code if format is valid', () => {
    const code = 'd2b385ad-fb4f-4e7c-8f81-2adee6c74bed'

    const result = validateCodeFormat(code);

    expect(result).toBe(true);
  });

  test('should fail code if empty', () => {
    const code = ''

    const result = validateCodeFormat(code);

    expect(result).toBe(false);
  });

  test('should fail code if format is valid', () => {
    const code = 'dsdksd-dsa-c2Æ'

    const result = validateCodeFormat(code);

    expect(result).toBe(false);
  });
});

describe('validateAddress', () => {
  test('should return false for empty address', async () => {
    expect(await validateAddress('')).toBe(false);
    expect(await validateAddress('   ')).toBe(false);
  });

  test('should return false for badly formatted address', async () => {
    expect(await validateAddress('!!!@@@123')).toBe(false);
  });

  test('should return true for valid format with verifyExists: false', async () => {
    const address = '123 Main Street, Oslo';
    const result = await validateAddress(address, { verifyExists: false });
    expect(result).toBe(true);
  });

  test('should return true if address format is valid and isExistingAddress returns true', async () => {
    const address = '456 Testveien, Bergen';
    vi.spyOn(addressService, 'isExistingAddress').mockResolvedValue(true);

    const result = await validateAddress(address);
    expect(result).toBe(true);
  });

  test('should return false if address format is valid but isExistingAddress returns false', async () => {
    const address = '789 Fake Street, Tromsø';
    vi.spyOn(addressService, 'isExistingAddress').mockResolvedValue(false);

    const result = await validateAddress(address);
    expect(result).toBe(false);
  });
});
