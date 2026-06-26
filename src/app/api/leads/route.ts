import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { Lead } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const sortBy = searchParams.get('sortBy') || 'created_at';
    const order = searchParams.get('order') || 'DESC';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = (page - 1) * limit;

    let query = 'SELECT * FROM leads WHERE 1=1';
    const params: any[] = [];

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    // Sanitize sortBy and order
    const allowedSortBy = ['created_at', 'contact_name', 'status', 'address', 'industry'];
    const finalSortBy = allowedSortBy.includes(sortBy) ? sortBy : 'created_at';
    const finalOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    query += ` ORDER BY ${finalSortBy} ${finalOrder}`;
    query += ` LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    const leads = db.prepare(query).all(...params) as Lead[];

    const countQuery = 'SELECT COUNT(*) as total FROM leads WHERE 1=1' + 
      (status ? ' AND status = ?' : '');
    
    const countParams = [];
    if (status) countParams.push(status);
    
    const totalResult = db.prepare(countQuery).get(...countParams) as { total: number };
    const total = totalResult.total;

    return NextResponse.json({
      leads,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { contact_name, phone, email, address, issue, industry, notes, source, userId } = body;

    if (!contact_name || !phone || !email) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const id = uuidv4();
    const created_at = new Date().toISOString();

    const stmt = db.prepare(`
      INSERT INTO leads (id, user_id, contact_name, phone, email, address, issue, industry, source, status, notes, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      userId || 'owner',
      contact_name,
      phone,
      email,
      address || '',
      issue || '',
      industry || 'General',
      source || 'Manual Entry',
      'new',
      notes || '',
      created_at
    );

    return NextResponse.json({ 
      id, 
      user_id: userId || 'owner', 
      contact_name, 
      phone, 
      email, 
      address, 
      issue, 
      industry, 
      source: source || 'Manual Entry',
      status: 'new', 
      notes,
      created_at 
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
