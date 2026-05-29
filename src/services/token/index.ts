import { type Token, db } from "../../db/index.ts";
import type { TokenProps } from "../../types/token.ts";

export async function getTokens() {
  return db.tokens.find();
}

export async function getToken(data: Partial<Token>) {
  return db.tokens.findOne(data);
}

export async function createToken(data: TokenProps) {
  const expireDate = new Date();
  expireDate.setDate(expireDate.getDate() + data.expiresIn);

  const doc = await db.tokens.create({
    clientIp: data.clientIp,
    discordId: data.discordId,
    scriptName: data.scriptName,
    expireDate,
  });

  return doc;
}

export async function deleteToken(data: Partial<Token>) {
  return db.tokens.deleteOne(data);
}
