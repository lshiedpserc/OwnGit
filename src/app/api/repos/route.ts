import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
  try {
    const repos = db.prepare('SELECT * FROM repositories').all();
    return NextResponse.json({ repos });
  } catch (error: unknown) {
    return NextResponse.json({ error: 'Failed to fetch repos', details: (error as Error).message }, { status: 500 });
  }
}
