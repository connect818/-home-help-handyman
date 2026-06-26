import db from './db';
import { v4 as uuidv4 } from 'uuid';
import { LeadPoolItem } from './types';

/**
 * Generates fresh leads for the user by pulling from the lead_pool.
 * In single user mode, we just assign them to the owner.
 */
export function generateLeadsForUser(userId: string, count: number = 20) {
  // Get random leads from pool that aren't already in the leads table (simplification)
  const poolLeads = db.prepare(`
    SELECT * FROM lead_pool 
    WHERE email NOT IN (SELECT email FROM leads)
    ORDER BY RANDOM() 
    LIMIT ?
  `).all(count) as LeadPoolItem[];

  const insertStmt = db.prepare(`
    INSERT INTO leads (id, user_id, contact_name, phone, email, address, issue, industry, source, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const now = new Date().toISOString();
  let added = 0;

  const transaction = db.transaction((leads: LeadPoolItem[]) => {
    for (const lead of leads) {
      insertStmt.run(
        uuidv4(),
        userId,
        lead.contact_name,
        lead.phone,
        lead.email,
        lead.address,
        lead.issue,
        lead.industry,
        lead.source,
        'new',
        now
      );
      added++;
    }
  });

  transaction(poolLeads);
  return added;
}
