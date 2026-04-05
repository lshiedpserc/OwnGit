import { NextResponse } from 'next/server';
import simpleGit from 'simple-git';

export async function GET() {
  const git = simpleGit(process.cwd());

  try {
    const isRepo = await git.checkIsRepo();
    if (!isRepo) {
      return NextResponse.json({ history: [], error: 'Not a git repository' }, { status: 400 });
    }

    const log = await git.log({ n: 50 }); // Get last 50 commits

    // Check status to get uncommitted changes count
    const status = await git.status();

    return NextResponse.json({
      history: log.all,
      latest: log.latest,
      total: log.total,
      uncommittedChanges: status.files.length,
      currentBranch: status.current,
    });
  } catch (error: unknown) {
    console.error('Failed to get git history:', error);
    return NextResponse.json({ history: [], error: 'Failed to get git history', details: (error as Error).message }, { status: 500 });
  }
}
