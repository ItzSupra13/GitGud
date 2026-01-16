import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    tasks: defineTable({
        isCompleted: v.boolean(),
        text: v.string()
    }),
    users: defineTable({
        clerkId: v.string(),
        firstName: v.optional(v.string()),
        lastName: v.optional(v.string()),
        imageUrl: v.optional(v.string()),
        email: v.string(),
        credits: v.number(),
    })
    .index("by_clerkId", ["clerkId"])
    .index("by_email", ["email"]),
});
