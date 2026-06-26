import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { Lead } from '@/lib/types';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');

    let leads;
    if (userId) {
        leads = db.prepare('SELECT * FROM leads WHERE user_id = ? ORDER BY created_at DESC').all(userId) as Lead[];
    } else {
        leads = db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all() as Lead[];
    }

    if (leads.length === 0) {
      return new NextResponse('No leads to export', { status: 404 });
    }

    const headers = ['ID', 'Contact Name', 'Phone', 'Email', 'Address', 'Issue', 'Source', 'Status', 'Notes', 'Created At'];
    const rows = leads.map(l => [
      l.id,
      `"${(l.contact_name || '').replace(/"/g, '""')}"`,
      l.phone,
      l.email,
      `"${(l.address || '').replace(/"/g, '""')}"`,
      `"${(l.issue || '').replace(/"/g, '""')}"`,
      l.source,
      l.status,
      `"${(l.notes || '').replace(/"/g, '""')}"`,
      l.created_at
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.join(','))
    ].join('\n');

    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="leads-export.csv"`
      }
    });
  } catch (error: any) {
    return new NextResponse(error.message, { status: 500 });
  }
}
