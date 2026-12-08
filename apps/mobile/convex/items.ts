import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireUserId } from "./lib/auth";

export const createItem = mutation({
	args: { name: v.string(), description: v.string() },
	handler: async (ctx, args) => {
		const newItemId = await ctx.db.insert("items", {
			userId: await requireUserId(ctx),
			name: args.name,
			description: args.description,
		});
		return newItemId;
	},
});

export const myItems = query({
	handler: async (ctx) => {
		const userId = await requireUserId(ctx);
		return ctx.db
			.query("items")
			.withIndex("by_user_id", (q) => q.eq("userId", userId))
			.collect();
	},
});
