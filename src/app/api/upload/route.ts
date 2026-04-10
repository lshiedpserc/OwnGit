import { NextResponse } from 'next/server';
import simpleGit from 'simple-git';

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const git = simpleGit(process.cwd());

    // Check if it's a git repo
    const isRepo = await git.checkIsRepo();
    if (!isRepo) {
      return NextResponse.json({ error: 'Not a git repository' }, { status: 400 });
    }

    // Stage all changes
    await git.add('.');

    // Commit
    const commitResult = await git.commit(message);

    // Optional: push
    // await git.push();

    return NextResponse.json({
      success: true,
      commit: commitResult.commit,
      summary: commitResult.summary
    });
  } catch (error: unknown) {
    console.error('Upload (commit) failed:', error);
    return NextResponse.json({ error: 'Upload failed', details: (error as Error).message }, { status: 500 });
  }
}
