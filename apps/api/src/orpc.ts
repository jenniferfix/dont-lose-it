// Adds `.route({ method, path, summary, tags, ... })` to procedures for the OpenAPI docs/REST routes.
import "@orpc/openapi/extensions/route";
import { ORPCError, os } from "@orpc/server";

import { auth } from "./auth";

export async function createContext(headers: Headers) {
	const session = await auth.api.getSession({ headers });
	return { session };
}

type Context = Awaited<ReturnType<typeof createContext>>;

export const publicProcedure = os.$context<Context>();

export const protectedProcedure = publicProcedure.use(({ context, next }) => {
	if (!context.session) throw new ORPCError("UNAUTHORIZED");
	return next({ context: { session: context.session } });
});
