import type { FastifyTypedInstance } from "../../types/fastify.ts";
import { TokenRequestObject } from "../../types/token.ts";
import {
  createToken,
  getToken,
  getTokens,
} from "../../services/token/index.ts";

export async function TokenRoutes(app: FastifyTypedInstance) {
  app.get("/tokens", { schema: { tags: ["token"] } }, async (_, reply) => {
    const tokens = await getTokens();
    return reply.status(200).send({ tokens });
  });

  app.get(
    "/token",
    {
      schema: {
        tags: ["token"],
        querystring: TokenRequestObject.partial(),
      },
    },
    async (request, reply) => {
      try {
        const token = await getToken(request.query);
        return reply.status(200).send({ token });
      } catch (e) {
        return reply.status(500).send("Internal server error.");
      }
    },
  );

  app.post(
    "/token",
    {
      schema: {
        body: TokenRequestObject,
      },
    },
    async (request, reply) => {
      try {
        await createToken(request.body);
      } catch (e) {
        return reply.status(400).send(e);
      }
    },
  );

  app.delete(
    "/token",
    {
      // schema: {
      //     body:
      // }
    },
    async (request, reply) => {},
  );
}
