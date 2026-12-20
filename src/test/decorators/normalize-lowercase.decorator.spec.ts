import { describe, expect, it } from '@jest/globals';
import { plainToInstance } from 'class-transformer';
import { NormalizeLowercase } from '../../decorators/normalize-lowercase.decorator';

class LowercaseDto {
  @NormalizeLowercase()
  value?: string | null;
}

describe('NormalizeLowercase', () => {
  it('should convert all letters to lowercase', () => {
    const dto = plainToInstance(LowercaseDto, {
      value: 'GODFREY STEVEN',
    });

    expect(dto.value).toBe('godfrey steven');
  });

  it.each([
    {
      description: 'mixed-case text',
      input: 'HeLLo WoRLd',
      expected: 'hello world',
    },
    {
      description: 'surrounding whitespace',
      input: '  HELLO WORLD  ',
      expected: 'hello world',
    },
    {
      description: 'repeated whitespace',
      input: 'FIRST   SECOND.\n\nTHIRD',
      expected: 'first second. third',
    },
  ])('should normalize $description', ({ input, expected }) => {
    const dto = plainToInstance(LowercaseDto, {
      value: input,
    });

    expect(dto.value).toBe(expected);
  });

  it('should preserve an empty string after trimming', () => {
    const dto = plainToInstance(LowercaseDto, {
      value: '   ',
    });

    expect(dto.value).toBe('');
  });

  it('should preserve an already lowercase string', () => {
    const dto = plainToInstance(LowercaseDto, {
      value: 'hello world',
    });

    expect(dto.value).toBe('hello world');
  });

  it('should preserve numbers and symbols while lowercasing letters', () => {
    const dto = plainToInstance(LowercaseDto, {
      value: 'USER123@EXAMPLE.COM!',
    });

    expect(dto.value).toBe('user123@example.com!');
  });

  it('should preserve null', () => {
    const dto = plainToInstance(LowercaseDto, {
      value: null,
    });

    expect(dto.value).toBeNull();
  });

  it('should preserve undefined', () => {
    const dto = plainToInstance(LowercaseDto, {});

    expect(dto.value).toBeUndefined();
  });
});
