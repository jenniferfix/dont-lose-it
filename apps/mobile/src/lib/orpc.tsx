import type { AppRouterClient } from "@dont-lose-it/api";
import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import { BatchLinkPlugin, DedupeLinkPlugin } from "@orpc/client/plugins";
import {
	createTanstackQueryUtils,
	OPERATION_CONTEXT_SYMBOL,
	type OperationContext,
} from "@orpc/tanstack-query";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { type ReactNode, useState } from "react";

import { API_URL } from "./api-url";
import { authClient } from "./auth-client";

/**
 * How long (ms) the client waits after the first call to collect more calls into one batch.
 * 0 batches only calls made in the same tick (e.g. queries started by the same render).
 */
export const BATCH_WAIT_MS = 0;

const link = new RPCLink<OperationContext>({
	origin: API_URL,
	url: "/rpc",
	// Reads go over GET (the server's CSRF plugin keeps that safe); everything else stays POST.
	// Inputs too long for a URL fall back to POST automatically.
	method: ({ context }) => {
		const type = context[OPERATION_CONTEXT_SYMBOL]?.type;
		return type === "query" || type === "infinite" ? "GET" : "POST";
	},
	async headers() {
		const cookie = await authClient.getCookie();
		return cookie ? { Cookie: cookie } : {};
	},
	fetch: (url, init) => fetch(url, { ...init, credentials: "omit" }),
	plugins: [
		// Merges identical in-flight GET (query) calls. Runs before batching.
		new DedupeLinkPlugin({ groups: [{ condition: () => true, context: {} }] }),
		// Sends concurrent calls as one request: queries in a GET batch, mutations in a POST batch.
		// Max batch size stays at the default (10), matching the server's BatchHandlerPlugin.
		new BatchLinkPlugin({ groups: [{ condition: () => true, context: {} }], wait: BATCH_WAIT_MS }),
	],
});

export const client: AppRouterClient = createORPCClient(link);

/** TanStack Query helpers, e.g. `useQuery(orpc.me.queryOptions())`. */
export const orpc = createTanstackQueryUtils(client);

export function ApiProvider({ children }: { children: ReactNode }) {
	const [queryClient] = useState(() => new QueryClient());
	return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
