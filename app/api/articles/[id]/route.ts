import { NextRequest, NextResponse } from "next/server";
import { getArticleById, updateArticle, deleteArticle, setFeatured } from "@/lib/data";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await getArticleById(id);
  if (!article) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ article });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const { title, excerpt, content, category, author, imageUrl, featured, tags } = body;

    if (featured === true) {
      await setFeatured(id);
      const article = await getArticleById(id);
      return NextResponse.json({ article });
    }

    const updated = await updateArticle(id, {
      ...(title && { title }),
      ...(excerpt && { excerpt }),
      ...(content && { body: content }),
      ...(category && { category }),
      ...(author && { author }),
      ...(imageUrl && { imageUrl }),
      ...(tags !== undefined && { tags }),
      ...(featured !== undefined && { featured }),
    });

    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ article: updated });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const success = await deleteArticle(id);
  if (!success) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ message: "Article deleted successfully" });
}
