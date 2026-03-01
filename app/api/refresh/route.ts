import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import ArticleModel from '@/models/Article';

function cleanContent(text?: string): string {
  if (!text) return "No content";

  return text
    .replace(/\s*\[\+\d+\s*chars\]\s*$/i, '') // remove only at the end
    .trim();
}

export async function GET(req: Request) {
  if (req.headers.get('Authorization') !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    await dbConnect();

    const apiKey = process.env.NEWS_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'no api key' }, { status: 500 });
    }

    const categories = [
      'business',
      'entertainment',
      'general',
      'health',
      'science',
      'sports',
      'technology'
    ];

    let allArticles: any[] = [];

    for (const category of categories) {
      const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.articles) {
        const mapped = data.articles.map((a: any) => ({
          title: a.title,
          excerpt: a.description || "No description",
          body: cleanContent(a.content) || a.description || "No content",
          category:
            category === 'general' ? 'World' :
            category.charAt(0).toUpperCase() + category.slice(1),
          author: a.author || a.source?.name || 'Unknown',
          imageUrl: a.urlToImage || "/news_hero_1.png",
          featured: false,
          tags: [] as string[],
          views: 0,
          createdBy: 'newsapi',
          articleUrl: a.url,
        }));

        allArticles.push(...mapped);
      }
    }

    if (allArticles.length === 0) {
      return NextResponse.json({ error: 'no articles' }, { status: 500 });
    }

    // random 4 or 5 featured
    const featureCount = Math.floor(Math.random() * 2) + 4;
    const shuffled = [...allArticles].sort(() => 0.5 - Math.random());

    for (let i = 0; i < featureCount && i < shuffled.length; i++) {
      shuffled[i].featured = true;
    }

    await ArticleModel.insertMany(shuffled);

    // storage control: delete half of newsapi items
    const newsapiItems = await ArticleModel.find({ createdBy: 'newsapi' });
    const half = Math.floor(newsapiItems.length / 2);
    const toDelete = newsapiItems.slice(0, half);

    if (toDelete.length > 0) {
      await ArticleModel.deleteMany({
        _id: { $in: toDelete.map(n => n._id) }
      });
    }

    return NextResponse.json({
      success: true,
      inserted: allArticles.length,
      deleted: toDelete.length
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'refresh failed' }, { status: 500 });
  }
}