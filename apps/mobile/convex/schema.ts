import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
	items: defineTable({
		userId: v.string(),
		parentId: v.optional(v.id("items")),
		name: v.string(),
		description: v.optional(v.string()),
	})
		.index("by_user_id", ["userId"])
		.index("by_user_parent", ["userId", "parentId"]),
});
