import type { AppRouterClient } from "@dont-lose-it/api";
import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import {
	createTanstackQueryUtils,
	OPERATION_CONTEXT_SYMBOL,
	type OperationContext,
} from "@orpc/tanstack-query";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { type ReactNode, useState } from "react";

import { API_URL } from "./api-url";
import { authClient } from "./auth-client";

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
});

export const client: AppRouterClient = createORPCClient(link);

/** TanStack Query helpers, e.g. `useQuery(orpc.me.queryOptions())`. */
export const orpc = createTanstackQueryUtils(client);

export function ApiProvider({ children }: { children: ReactNode }) {
	const [queryClient] = useState(() => new QueryClient());
	return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
