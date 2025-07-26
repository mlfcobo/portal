import { z } from "zod";

export const Customer = z.object({
  id: z.uuid(),
  name: z.string(),
  short_name: z.string(),
  business_category: z.string(),
  market_category: z.string(),
  sein: z.string(),
  substation: z.string(),
  created_at: z.coerce.date(),
  enabled: z.boolean(),
});

export const Customers = z.array(Customer);

export type TypeCustomer = z.infer<typeof Customer>;
