import chalk from "chalk";
import mongoose from "mongoose";
import { env } from "../utils/env.ts";
import { TokenModel } from "./schemas/token.ts";

try {
  console.log(chalk.blue("📶 Connecting database..."));
  await mongoose.connect(env.DATABASE_URL, {
    dbName: "authapi",
  });
  console.log(chalk.green("🗃️  MongoDB connected"));
} catch (err) {
  console.error(err);
  process.exit(1);
}

export const db = {
  tokens: TokenModel,
};

export * from "./schemas/token.ts";
