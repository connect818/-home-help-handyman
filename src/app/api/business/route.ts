import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';
import { seedLeadPool } from '@/lib/seed';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { business_name, email, phone, service_area } = body;

    if (!business_name || !email) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const id = uuidv4();
    const created_at = new Date().toISOString();

    const stmt = db.prepare(`
      INSERT INTO users (id, business_name, email, phone, service_area, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    stmt.run(id, business_name, email, phone || '', service_area || '', created_at);

    // Ensure lead pool is seeded
    seedLeadPool();

    return NextResponse.json({ id, business_name, email, phone, service_area, created_at });
  } catch (error: any) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return NextResponse.json({ error: 'Email already exists' }, { status: 400 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get('email');

  let user;
  if (email) {
    user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  } else {
    // In single user mode, just return the first user
    user = db.prepare('SELECT * FROM users LIMIT 1').get();
  }

  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  return NextResponse.json(user);
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, business_name, email, phone, service_area } = body;

    if (!id) {
        // If no ID provided, update the first user
        const firstUser = db.prepare('SELECT id FROM users LIMIT 1').get() as any;
        if (!firstUser) return NextResponse.json({ error: 'User not found' }, { status: 404 });
        
        const fields = [];
        const values = [];
        if (business_name !== undefined) { fields.push('business_name = ?'); values.push(business_name); }
        if (email !== undefined) { fields.push('email = ?'); values.push(email); }
        if (phone !== undefined) { fields.push('phone = ?'); values.push(phone); }
        if (service_area !== undefined) { fields.push('service_area = ?'); values.push(service_area); }
        
        if (fields.length === 0) return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
        
        const query = `UPDATE users SET ${fields.join(', ')} WHERE id = ?`;
        values.push(firstUser.id);
        db.prepare(query).run(...values);
        return NextResponse.json({ success: true });
    }

    const fields = [];
    const values = [];
    if (business_name !== undefined) { fields.push('business_name = ?'); values.push(business_name); }
    if (email !== undefined) { fields.push('email = ?'); values.push(email); }
    if (phone !== undefined) { fields.push('phone = ?'); values.push(phone); }
    if (service_area !== undefined) { fields.push('service_area = ?'); values.push(service_area); }

    if (fields.length === 0) {
      return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
    }

    const query = `UPDATE users SET ${fields.join(', ')} WHERE id = ?`;
    values.push(id);

    const result = db.prepare(query).run(...values);

    if (result.changes === 0) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
