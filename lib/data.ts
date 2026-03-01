import dbConnect from "@/lib/mongodb";
import ArticleModel from "@/models/Article";

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  author: string;
  publishedAt: string;
  imageUrl: string;
  featured?: boolean;
  tags?: string[];
  views?: number;
  createdBy?: string;
  articleUrl?: string;
}

const mapDocToArticle = (doc: any): Article => {
  return {
    id: doc._id.toString(),
    title: doc.title,
    excerpt: doc.excerpt,
    body: doc.body,
    category: doc.category,
    author: doc.author,
    publishedAt: doc.createdAt ? doc.createdAt.toISOString() : new Date().toISOString(),
    imageUrl: doc.imageUrl,
    featured: doc.featured,
    tags: doc.tags,
    views: doc.views,
    createdBy: doc.createdBy,
    articleUrl: doc.articleUrl,
  };
};

export async function getAllArticles(): Promise<Article[]> {
  await dbConnect();
  const docs = await ArticleModel.find().sort({ createdAt: -1 });
  return docs.map(mapDocToArticle);
}

export async function getArticleById(id: string): Promise<Article | undefined> {
  await dbConnect();
  try {
    const doc = await ArticleModel.findById(id);
    if (!doc) return undefined;
    doc.views = (doc.views || 0) + 1;
    await doc.save();
    return mapDocToArticle(doc);
  } catch {
    return undefined;
  }
}

export async function getMostReadArticles(limit: number = 5): Promise<Article[]> {
  await dbConnect();
  const docs = await ArticleModel.find().sort({ views: -1 }).limit(limit);
  return docs.map(mapDocToArticle);
}

export async function getArticlesByCategory(category: string): Promise<Article[]> {
  await dbConnect();
  const docs = await ArticleModel.find({ category: new RegExp(`^${category}$`, 'i') }).sort({ createdAt: -1 });
  return docs.map(mapDocToArticle);
}

export async function getFeaturedArticle(): Promise<Article | undefined> {
  await dbConnect();
  const doc = await ArticleModel.findOne({ featured: true }).sort({ createdAt: -1 });
  if (doc) return mapDocToArticle(doc);
  const fallback = await ArticleModel.findOne().sort({ createdAt: -1 });
  return fallback ? mapDocToArticle(fallback) : undefined;
}

export async function createArticle(data: Omit<Article, "id" | "publishedAt">): Promise<Article> {
  await dbConnect();
  const doc = await ArticleModel.create(data);
  return mapDocToArticle(doc);
}

export async function updateArticle(id: string, data: Partial<Omit<Article, "id">>): Promise<Article | null> {
  await dbConnect();
  try {
    const doc = await ArticleModel.findByIdAndUpdate(id, data, { new: true });
    return doc ? mapDocToArticle(doc) : null;
  } catch {
    return null;
  }
}

export async function deleteArticle(id: string): Promise<boolean> {
  await dbConnect();
  try {
    const res = await ArticleModel.findByIdAndDelete(id);
    return !!res;
  } catch {
    return false;
  }
}

export async function setFeatured(id: string): Promise<void> {
  await dbConnect();
  await ArticleModel.updateMany({ _id: { $ne: id } }, { featured: false });
  await ArticleModel.findByIdAndUpdate(id, { featured: true });
}

export const CATEGORIES = [
  "World",
  "Politics",
  "Business",
  "Science",
  "Sports",
  "Technology",
  "Health",
  "Entertainment",
  "Lifestyle",
];
