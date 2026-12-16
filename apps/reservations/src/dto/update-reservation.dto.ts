import z from 'zod';

import { CreateReservationSchema } from './create-reservation.dto';

export const UpdateReservationSchema = CreateReservationSchema.partial();

export type UpdateReservationDto = z.infer<typeof UpdateReservationSchema>;
