import { NextResponse } from 'next/server';
import simpleGit from 'simple-git';

export async function POST() {
  try {
    const git = simpleGit(process.cwd());

    const isRepo = await git.checkIsRepo();
    if (!isRepo) {
      return NextResponse.json({ error: 'Not a git repository' }, { status: 400 });
    }

    try {
      await git.fetch();
      await git.merge(['@u']); // try to merge upstream
    } catch (e) {
      console.warn("Sync warning:", e);
    }

    return NextResponse.json({ success: true, message: 'Synced successfully' });
  } catch (error: unknown) {
    console.error('Sync failed:', error);
    return NextResponse.json({ error: 'Sync failed', details: (error as Error).message }, { status: 500 });
  }
}
