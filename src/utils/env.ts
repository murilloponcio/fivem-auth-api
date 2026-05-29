import "dotenv/config";
import { z } from "zod";

export const env = z
  .object({
    HOST: z.ipv4().default("0.0.0.0"),
    PORT: z.coerce.number().default(3333),
    TOKEN: z.string(),
    DATABASE_URL: z.string(),
  })
  .parse(process.env);
