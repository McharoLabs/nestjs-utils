import { Transform } from 'class-transformer';

/**
 * Normalizes a string by trimming surrounding whitespace,
 * collapsing repeated spaces, and converting letters to lowercase.
 *
 * Null, undefined, and non-string values are returned unchanged.
 *
 * @example
 * class RegistrationDto {
 *   @NormalizeLowercase()
 *   email?: string | null;
 * }
 *
 * "  GODFREY   STEVEN  " => "godfrey steven"
 * "GodfreY"              => "godfrey"
 * null                   => null
 * undefined              => undefined
 */
export function NormalizeLowercase(): PropertyDecorator {
  return Transform(({ value }: { value: unknown }): unknown => {
    if (typeof value !== 'string') {
      return value;
    }

    return value.trim().replace(/\s+/g, ' ').toLowerCase();
  });
}
