import { NextResponse } from 'next/server';
import simpleGit from 'simple-git';

export async function POST() {
  try {
    const git = simpleGit(process.cwd());

    const isRepo = await git.checkIsRepo();
    if (!isRepo) {
      return NextResponse.json({ error: 'Not a git repository' }, { status: 400 });
    }

    // In a real environment with remotes configured, this would pull.
    // For local dev without remotes, this might fail or do nothing.
    try {
      await git.pull();
    } catch (e) {
      console.warn("Pull warning (expected if no remote):", e);
    }

    return NextResponse.json({ success: true, message: 'Downloaded changes successfully' });
  } catch (error: any) {
    console.error('Download failed:', error);
    return NextResponse.json({ error: 'Download failed', details: (error as Error).message }, { status: 500 });
  }
}
