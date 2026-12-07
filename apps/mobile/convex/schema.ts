import {defineSchema, defineTable} from "convex/server"
import {v} from "convex/values"

export default defineSchema({
  items: defineTable({
    userId: v.string(),
    parentId: v.id("item"),
    name: v.string(),
    description: v.string(),
  }),
})
