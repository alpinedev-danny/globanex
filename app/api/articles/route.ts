// API route: GET /api/articles — return all articles
// POST /api/articles — create a new article

import { NextRequest, NextResponse } from "next/server";
import { getAllArticles, createArticle, CATEGORIES } from "@/lib/data";

export async function GET() {
  const articles = await getAllArticles();
  return NextResponse.json({ articles });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, excerpt, content, category, author, imageUrl, featured, tags } = body;

    if (!title || !excerpt || !content || !category || !author) {
      return NextResponse.json(
        { error: "Missing required fields: title, excerpt, content, category, author" },
        { status: 400 }
      );
    }

    if (!CATEGORIES.includes(category)) {
      return NextResponse.json(
        { error: `Invalid category. Must be one of: ${CATEGORIES.join(", ")}` },
        { status: 400 }
      );
    }

    const article = await createArticle({
      title: title.trim(),
      excerpt: excerpt.trim(),
      body: content.trim(),
      category,
      author: author.trim(),
      imageUrl: imageUrl || "/news_hero_1.png",
      featured: !!featured,
      tags: Array.isArray(tags) ? tags : [],
    });

    return NextResponse.json({ article }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
