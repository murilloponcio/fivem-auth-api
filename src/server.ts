import { fastifyCors } from "@fastify/cors";
import { fastifySwagger } from "@fastify/swagger";
import { fastify } from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
  jsonSchemaTransform,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import ScalarApiReference from "@scalar/fastify-api-reference";
import { routes } from "./routes/index.ts";
import { env } from "./utils/env.ts";
import chalk from "chalk";

const app = fastify().withTypeProvider<ZodTypeProvider>();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(fastifyCors, {
  origin: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  credentials: true,
});

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: "FiveM Scripts Auth API",
      description: "API to authenticate FiveM scripts by token",
      version: "1.0.0",
    },
  },
  transform: jsonSchemaTransform,
});

app.register(ScalarApiReference, {
  routePrefix: "/docs",
});

app.addHook("preHandler", async (request, reply) => {
  const token = request.headers.authorization;

  if (!token || token !== env.TOKEN) {
    return reply.status(401).send();
  }
});

app.register(routes, { prefix: "/api/v1" });

app.listen({ host: env.HOST, port: env.PORT }).then(() => {
  console.log(
    chalk.green(`🚀 HTTP server running in http://localhost:${env.PORT}`),
  );
  console.log(
    chalk.yellowBright(
      `📚 Docs available in http://localhost:${env.PORT}/docs`,
    ),
  );
});
