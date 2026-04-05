import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const p = await params;
    const filePathArray = p.path || [];
    const requestedPath = filePathArray.join('/');

    // Security check
    const safePath = path.normalize(requestedPath).replace(/^(\.\.(\/|\\|$))+/, '');
    const absolutePath = path.join(process.cwd(), safePath);

    const stats = await fs.promises.stat(absolutePath);

    if (stats.isDirectory()) {
      return NextResponse.json({ error: 'Path is a directory' }, { status: 400 });
    }

    const content = await fs.promises.readFile(absolutePath, 'utf8');

    // Determine language based on extension for basic syntax highlighting info
    const ext = path.extname(absolutePath).toLowerCase();
    let type = 'plaintext';
    if (['.js', '.jsx'].includes(ext)) type = 'javascript';
    else if (['.ts', '.tsx'].includes(ext)) type = 'typescript';
    else if (ext === '.css') type = 'css';
    else if (ext === '.json') type = 'json';
    else if (ext === '.md') type = 'markdown';
    else if (['.html', '.htm'].includes(ext)) type = 'html';

    return NextResponse.json({
      content,
      metadata: {
        size: stats.size,
        modifiedAt: stats.mtime.toISOString(),
        type,
        lines: content.split('\n').length
      }
    });
  } catch (error: unknown) {
    console.error('Failed to read file:', error);
    return NextResponse.json({ error: 'Failed to read file', details: (error as Error).message }, { status: 500 });
  }
}
