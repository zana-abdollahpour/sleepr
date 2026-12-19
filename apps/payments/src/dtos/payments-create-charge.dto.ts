import { CreateChargeDtoSchema } from '@app/common/dtos';
import { z } from 'zod';

export const PaymentsCreateChargeDtoSchema = CreateChargeDtoSchema.extend({
  email: z.email(),
});

export type PaymentsCreateChargeDto = z.infer<
  typeof PaymentsCreateChargeDtoSchema
>;
