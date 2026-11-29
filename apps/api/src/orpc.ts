// Adds `.route({ method, path, summary, tags, ... })` to procedures for the OpenAPI docs/REST routes.
import "@orpc/openapi/extensions/route";

import { auth } from "@dont-lose-it/auth";
import { os } from "@orpc/server";

export async function createContext(headers: Headers) {
	const session = await auth.api.getSession({ headers });
	return { session };
}

type Context = Awaited<ReturnType<typeof createContext>>;

// Typed errors: thrown with `errors.<CODE>()` in middleware and handlers; clients get the `code`
// typed and can narrow with `isDefinedError`. HTTP status comes from the code.

/** Declared on every `protectedProcedure`. 401: not signed in, or the session expired. Signing in fixes it. */
export const authErrors = {
	UNAUTHORIZED: { message: "You need to be signed in." },
};

/**
 * Add per procedure, only where it can happen: `protectedProcedure.errors(forbiddenErrors).handler(...)`.
 * 403: signed in, but not allowed to do this (e.g. read-only access). Signing in again won't help.
 */
export const forbiddenErrors = {
	FORBIDDEN: { message: "You don't have permission to do this." },
};

export const publicProcedure = os.$context<Context>();

export const protectedProcedure = publicProcedure
	.errors(authErrors)
	.use(({ context, next, errors }) => {
		if (!context.session) throw errors.UNAUTHORIZED();
		return next({ context: { session: context.session } });
	});
