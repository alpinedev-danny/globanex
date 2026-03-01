import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import ArticleModel from '@/models/Article';

export async function GET(req: Request) {
  if (req.headers.get('Authorization') !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    await dbConnect();

    // find only docs created by newsapi
    const items = await ArticleModel.find({ createdBy: 'newsapi' });

    if (items.length === 0) {
      return NextResponse.json({
        success: true,
        deleted: 0,
        message: 'no items to delete'
      });
    }

    // delete 70%
    const countToDelete = Math.floor(items.length * 0.4);
    const toDelete = items.slice(0, countToDelete);

    if (toDelete.length > 0) {
      await ArticleModel.deleteMany({
        _id: { $in: toDelete.map(item => item._id) }
      });
    }

    return NextResponse.json({
      success: true,
      deleted: toDelete.length
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'cleaner failed' }, { status: 500 });
  }
}