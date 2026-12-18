import z from 'zod';

export const portValidationSchema = z.coerce
  .number()
  .int('PORT must be an integer')
  .min(1, 'PORT must be between 1 and 65535')
  .max(65535, 'PORT must be between 1 and 65535');

export const hostValidationSchema = z
  .string()
  .min(1, 'Hostname is required')
  .max(253, 'Hostname must be 253 characters or less')
  .regex(
    /^(?=.{1,253}$)(?!-)[a-zA-Z0-9-]{1,63}(?<!-)(\.(?!-)[a-zA-Z0-9-]{1,63}(?<!-))*\.?$/,
    'Invalid hostname',
  );
