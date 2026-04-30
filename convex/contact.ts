import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const submitRequest = mutation({
  args: {
    name: v.string(),
    phone: v.string(),
    email: v.string(),
    service: v.string(),
    message: v.string(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    await ctx.db.insert("contactRequests", args);
    return null;
  },
});
