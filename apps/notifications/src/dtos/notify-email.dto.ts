import { z } from 'zod';

export const NotifyEmailDtoSchema = z.object({
  email: z.email(),
  text: z.string().min(1),
});

export type NotifyEmailDto = z.infer<typeof NotifyEmailDtoSchema>;
