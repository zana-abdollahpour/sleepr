import { z } from 'zod';

export const CreateReservationSchema = z.object({
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  placeId: z.string().min(1),
  invoiceId: z.string().min(1),
});

export type CreateReservationDto = z.infer<typeof CreateReservationSchema>;
