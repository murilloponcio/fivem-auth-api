import type { FastifyTypedInstance } from "../types/fastify.ts";
import { TokenRoutes } from "./token/routes.ts";

export async function routes(app: FastifyTypedInstance) {
    app.register(TokenRoutes);
}