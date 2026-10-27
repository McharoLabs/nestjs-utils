import { describe, expect, it } from '@jest/globals';
import { plainToInstance } from 'class-transformer';
import { ToUpperCase } from '../../decorators';

class UpperCaseDto {
  @ToUpperCase()
  code?: string | null;
}

describe('ToUpperCase', () => {
  it('should convert lowercase strings to uppercase', () => {
    const dto = plainToInstance(UpperCaseDto, {
      code: 'john doe',
    });

    expect(dto.code).toBe('JOHN DOE');
  });

  it('should convert mixed-case strings to uppercase', () => {
    const dto = plainToInstance(UpperCaseDto, {
      code: 'John_Doe',
    });

    expect(dto.code).toBe('JOHN_DOE');
  });

  it('should trim surrounding whitespace', () => {
    const dto = plainToInstance(UpperCaseDto, {
      code: '  john doe  ',
    });

    expect(dto.code).toBe('JOHN DOE');
  });

  it('should handle strings with hyphens and underscores', () => {
    const dto = plainToInstance(UpperCaseDto, {
      code: 'john_doe-smith',
    });

    expect(dto.code).toBe('JOHN_DOE-SMITH');
  });

  it('should preserve null', () => {
    const dto = plainToInstance(UpperCaseDto, {
      code: null,
    });

    expect(dto.code).toBeNull();
  });

  it('should preserve undefined', () => {
    const dto = plainToInstance(UpperCaseDto, {});

    expect(dto.code).toBeUndefined();
  });

  it('should preserve an empty string', () => {
    const dto = plainToInstance(UpperCaseDto, {
      code: '',
    });

    expect(dto.code).toBe('');
  });

  it('should preserve non-string values unchanged', () => {
    const dto = plainToInstance(UpperCaseDto, {
      code: 123,
    });

    expect(dto.code).toBe(123);
  });
});
