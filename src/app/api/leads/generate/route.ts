import { NextRequest, NextResponse } from 'next/server';
import { generateLeadsForUser } from '@/lib/lead-engine';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userId } = body;

    // userId is optional in single user mode, but we'll take it if provided
    const count = generateLeadsForUser(userId);

    return NextResponse.json({ success: true, leadsGenerated: count });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
