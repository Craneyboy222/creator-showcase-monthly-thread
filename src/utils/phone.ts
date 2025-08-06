/* Phone utilities */
import { parsePhoneNumberFromString } from 'libphonenumber-js';

export function formatPhoneNumber(phone: string, country: string): string {
  const phoneNumber = parsePhoneNumberFromString(phone, country);
  if (!phoneNumber) {
    throw new Error('Invalid phone number');
  }
  return phoneNumber.formatInternational();
}

export function isValidPhoneNumber(phone: string, country: string): boolean {
  const phoneNumber = parsePhoneNumberFromString(phone, country);
  return phoneNumber ? phoneNumber.isValid() : false;
}