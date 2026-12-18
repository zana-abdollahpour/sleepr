import { z } from 'zod';

function isCreditCard(value: string): boolean {
  // Must be a string of digits, length 13–19 (typical card range)
  const sanitized = value.replace(/[\s-]/g, ''); // tolerate spaces/dashes
  if (!/^\d{13,19}$/.test(sanitized)) return false;

  // Luhn algorithm
  let sum = 0;
  let shouldDouble = false;
  for (let i = sanitized.length - 1; i >= 0; i--) {
    let digit = Number(sanitized[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

export const cardDtoSchema = z.object({
  cvc: z.string().min(1, 'CVC is required'),
  exp_month: z.number().int().min(1).max(12),
  exp_year: z.number().int(),
  number: z.string().refine(isCreditCard, 'Invalid credit card number'),
});

export type CardDto = z.infer<typeof cardDtoSchema>;
