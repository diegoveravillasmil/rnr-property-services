import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  contactRequests: defineTable({
    name: v.string(),
    phone: v.string(),
    email: v.string(),
    service: v.string(),
    message: v.string(),
  }),
});
