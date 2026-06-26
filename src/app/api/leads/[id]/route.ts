import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const lead = db.prepare('SELECT * FROM leads WHERE id = ?').get(id);

    if (!lead) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    }

    return NextResponse.json(lead);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const body = await req.json();
    const { status, notes, address, issue, contact_name, phone, email, industry } = body;

    const fieldsToUpdate: string[] = [];
    const values: any[] = [];

    if (status !== undefined) { fieldsToUpdate.push('status = ?'); values.push(status); }
    if (notes !== undefined) { fieldsToUpdate.push('notes = ?'); values.push(notes); }
    if (address !== undefined) { fieldsToUpdate.push('address = ?'); values.push(address); }
    if (issue !== undefined) { fieldsToUpdate.push('issue = ?'); values.push(issue); }
    if (contact_name !== undefined) { fieldsToUpdate.push('contact_name = ?'); values.push(contact_name); }
    if (phone !== undefined) { fieldsToUpdate.push('phone = ?'); values.push(phone); }
    if (email !== undefined) { fieldsToUpdate.push('email = ?'); values.push(email); }
    if (industry !== undefined) { fieldsToUpdate.push('industry = ?'); values.push(industry); }

    if (fieldsToUpdate.length === 0) {
      return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
    }

    const query = `UPDATE leads SET ${fieldsToUpdate.join(', ')} WHERE id = ?`;
    values.push(id);

    const stmt = db.prepare(query);
    const result = stmt.run(...values);

    if (result.changes === 0) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    const stmt = db.prepare('DELETE FROM leads WHERE id = ?');
    const result = stmt.run(id);

    if (result.changes === 0) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
