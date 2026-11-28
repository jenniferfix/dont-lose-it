import { OpenAPIGenerator } from "@orpc/openapi";
import { OpenAPIHandler } from "@orpc/openapi/fetch";
import { OpenAPIReferenceHandlerPlugin } from "@orpc/openapi/plugins";
import { onError } from "@orpc/server";
import { GetMethodCsrfProtectionHandlerPlugin } from "@orpc/server/plugins";
import { ZodToJsonSchemaConverter } from "@orpc/zod";

import { appRouter } from "./router";

/** Where the REST (OpenAPI) version of the router is mounted. */
export const OPENAPI_PREFIX = "/api";

const generator = new OpenAPIGenerator({
	// Turns Zod `.input()` / `.output()` schemas into JSON Schema for the docs.
	converters: [new ZodToJsonSchemaConverter()],
});

/**
 * Serves the same router as REST, plus the Scalar docs and spec:
 *   - docs: GET /api/docs      (Scalar UI)
 *   - spec: GET /api/spec.json
 * Docs and spec are only served outside production. The REST routes themselves are always on.
 */
export const openapiHandler = new OpenAPIHandler(appRouter, {
	plugins: [
		// Same protection as /rpc: REST GET routes are sent cookies too.
		new GetMethodCsrfProtectionHandlerPlugin(),
		new OpenAPIReferenceHandlerPlugin({
			provider: "scalar",
			docsPath: "/docs",
			specPath: "/spec.json",
			allow: process.env.NODE_ENV !== "production",
			// Regenerated on every request, so new procedures show up after the dev server reloads.
			spec: () =>
				generator.generate(appRouter, {
					// 3.2 is the default but very new; 3.1 is what most UIs and codegen tools support today.
					version: "3.1.0",
					base: {
						info: { title: "Don't Lose It API", version: "0.0.1" },
						servers: [{ url: OPENAPI_PREFIX }],
					},
				}),
		}),
	],
	interceptors: [onError((error) => console.error(error))],
});
