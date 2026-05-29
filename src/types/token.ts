import { z } from "zod";

export const TokenRequestObject = z.object({
  clientIp: z.string("Missing client ip."),
  discordId: z.string("Missing discord id."),
  scriptName: z.string("Missing script name."),
  expiresIn: z.coerce.number("Missing expiration days."),
});

export type TokenProps = z.infer<typeof TokenRequestObject>