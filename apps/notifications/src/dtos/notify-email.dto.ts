import { z } from 'zod';

export const NotifyEmailDtoSchema = z.object({
  email: z.email(),
});

export type NotifyEmailDto = z.infer<typeof NotifyEmailDtoSchema>;
