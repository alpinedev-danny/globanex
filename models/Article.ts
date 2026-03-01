import mongoose from "mongoose";

const ArticleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    excerpt: { type: String, required: true },
    body: { type: String, required: true },
    category: { type: String, required: true },
    author: { type: String, required: true },
    imageUrl: { type: String, required: true },
    featured: { type: Boolean, default: false },
    tags: { type: [String], default: [] },
    views: { type: Number, default: 0 },
    createdBy: { type: String, default: "admin" },
    articleUrl: { type: String, required: false },
  },
  { timestamps: true }
);

// Virtual publishedAt
ArticleSchema.virtual("publishedAt").get(function () {
  return this.createdAt
    ? this.createdAt.toISOString()
    : new Date().toISOString();
});

// Include virtuals & clean output
ArticleSchema.set("toJSON", {
  virtuals: true,
  transform: (_doc, ret) => {
    const { _id, __v, ...rest } = ret;
    return rest;
  },
});

ArticleSchema.set("toObject", { virtuals: true });

export default mongoose.models.Article ||
  mongoose.model("Article", ArticleSchema);