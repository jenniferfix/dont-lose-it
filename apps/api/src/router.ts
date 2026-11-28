import type { RouterClient } from "@orpc/server";

import { protectedProcedure, publicProcedure } from "./orpc";

export const appRouter = {
	health: publicProcedure.handler(() => ({ ok: true })),
	me: protectedProcedure.handler(({ context }) => context.session.user),
};

export type AppRouter = typeof appRouter;
export type AppRouterClient = RouterClient<AppRouter>;
