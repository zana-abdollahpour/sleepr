import { z } from 'zod';

import { CreateChargeDtoSchema } from '@app/common/dtos';

export const CreateReservationSchema = z.object({
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  charge: CreateChargeDtoSchema,
});

export type CreateReservationDto = z.infer<typeof CreateReservationSchema>;
