import { z } from 'zod';

export const GetUserDtoSchema = z.object({
  _id: z.string().min(1),
});

export type GetUserDto = z.infer<typeof GetUserDtoSchema>;
