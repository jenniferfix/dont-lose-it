import { auth } from "@dont-lose-it/auth";
import { serve } from "@hono/node-server";
import { onError } from "@orpc/server";
import { RPCHandler } from "@orpc/server/fetch";
import { BatchHandlerPlugin, GetMethodCsrfProtectionHandlerPlugin } from "@orpc/server/plugins";
import { Hono } from "hono";

import { OPENAPI_PREFIX, openapiHandler } from "./openapi";
import { createContext } from "./orpc";
import { appRouter } from "./router";

const app = new Hono();

app.on(["GET", "POST"], "/api/auth/*", (c) => auth.handler(c.req.raw));

const rpcHandler = new RPCHandler(appRouter, {
	// GET lets queries be deduped (and cached). oRPC disables it by default because a
	// cross-site link could trigger it with the user's cookies; the CSRF plugin blocks those.
	allowMethods: ["GET", "POST"],
	// Each batched subrequest still goes through the CSRF check individually.
	plugins: [new GetMethodCsrfProtectionHandlerPlugin(), new BatchHandlerPlugin()],
	interceptors: [onError((error) => console.error(error))],
});

app.use("/rpc/*", async (c, next) => {
	const { matched, response } = await rpcHandler.handle(c.req.raw, {
		prefix: "/rpc",
		context: () => createContext(c.req.raw.headers),
	});
	if (matched) return c.newResponse(response.body, response);
	await next();
});

// REST version of the router + docs (see openapi.ts). Registered after /api/auth/*, so auth keeps priority.
app.use(`${OPENAPI_PREFIX}/*`, async (c, next) => {
	const { matched, response } = await openapiHandler.handle(c.req.raw, {
		prefix: OPENAPI_PREFIX,
		context: () => createContext(c.req.raw.headers),
	});
	if (matched) return c.newResponse(response.body, response);
	await next();
});

const port = Number(process.env.PORT ?? 3000);
serve({ fetch: app.fetch, port }, (info) => {
	console.log(`API listening on http://localhost:${info.port}`);
});
