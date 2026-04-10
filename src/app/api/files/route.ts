import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const dirPath = searchParams.get('path') || '.';

  // Security check: prevent traversing above current directory
  const safePath = path.normalize(dirPath).replace(/^(\.\.(\/|\\|$))+/, '');

  // Assume root of repo is process.cwd() for now, or could map to a specific /repos directory
  // Setting it to process.cwd() allows owngit to manage its own codebase for demo purposes
  const targetDir = path.join(process.cwd(), safePath);

  try {
    const items = await fs.promises.readdir(targetDir, { withFileTypes: true });

    // Sort directories first, then alphabetically
    const sortedItems = items.sort((a, b) => {
      if (a.isDirectory() && !b.isDirectory()) return -1;
      if (!a.isDirectory() && b.isDirectory()) return 1;
      return a.name.localeCompare(b.name);
    });

    const fileList = await Promise.all(sortedItems.map(async (item) => {
      const itemPath = path.join(targetDir, item.name);
      const stats = await fs.promises.stat(itemPath);

      return {
        name: item.name,
        isDirectory: item.isDirectory(),
        size: stats.size,
        modifiedAt: stats.mtime.toISOString(),
        path: path.join(safePath, item.name).replace(/\\/g, '/'),
      };
    }));

    return NextResponse.json({ files: fileList });
  } catch (error: unknown) {
    console.error('Failed to list files:', error);
    return NextResponse.json({ error: 'Failed to list files', details: (error as Error).message }, { status: 500 });
  }
}
