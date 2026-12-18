import { z } from 'zod';

import { cardDtoSchema } from './card.dto';

export const CreateChargeDtoSchema = z.object({
  card: cardDtoSchema,
  amount: z.number(),
});

export type CreateChargeDto = z.infer<typeof CreateChargeDtoSchema>;
