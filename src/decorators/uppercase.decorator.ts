import { Transform } from 'class-transformer';

/**
 * Trims leading and trailing whitespace and converts the string to uppercase.
 *
 * Null, undefined, and non-string values are returned unchanged.
 *
 * @example
 * class UserDto {
 *   @ToUpperCase()
 *   code?: string | null;
 * }
 *
 * ToUpperCase("  john doe  ") => "JOHN DOE"
 * ToUpperCase("john_doe")   => "JOHN_DOE"
 * ToUpperCase("john-doe")   => "JOHN-DOE"
 * ToUpperCase(null)         => null
 * ToUpperCase(undefined)    => undefined
 */
export function ToUpperCase(): PropertyDecorator {
  return Transform(({ value }: { value: unknown }): unknown => {
    if (typeof value !== 'string') {
      return value;
    }

    return value.trim().toUpperCase();
  });
}
