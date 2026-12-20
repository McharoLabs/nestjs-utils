import { CountryCode } from 'libphonenumber-js/mobile';

export interface PhoneInfo {
  valid: boolean;
  internationalNumber: string | null;
  nationalNumber: string | null;
  countryCode: CountryCode | null;
  countryCallingCode: string | null;
  isMobile: boolean;
  operator: string | null;
}
