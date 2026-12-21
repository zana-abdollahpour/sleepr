import { z } from 'zod';

import { ROLES } from '@app/common/models';

export const CreateUserDtoSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(8)
    .regex(/[A-Z]/, 'Password must contain uppercase letter')
    .regex(/[a-z]/, 'Password must contain lowercase letter')
    .regex(/[0-9]/, 'Password must contain number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain special character'),
  roles: z.array(z.enum(ROLES)).optional(),
});

export type CreateUserDto = z.infer<typeof CreateUserDtoSchema>;
