import db from './db';
import { v4 as uuidv4 } from 'uuid';

const industries = ['Plumbing', 'Electrical', 'Painting', 'Carpentry', 'Gardening'];
const sources = ['Community Board', 'Nextdoor', 'Facebook', 'Referral', 'Website'];
const locations = ['Coventry', 'Kenilworth', 'Leamington Spa', 'Warwick', 'Nuneaton', 'Bedworth', 'Rugby', 'Solihull'];
const firstNames = ['James', 'Mary', 'Robert', 'Patricia', 'John', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth'];
const lastNames = ['Smith', 'Jones', 'Taylor', 'Brown', 'Williams', 'Wilson', 'Johnson', 'Davies', 'Robinson', 'Wright'];
const issues = [
  'Leaking tap in kitchen', 
  'Broken light switch in lounge', 
  'Peeling paint on exterior wall', 
  'Hinge broken on kitchen cabinet', 
  'Overgrown backyard needs clearing', 
  'Toilet not flushing correctly',
  'Flickering lights in hallway', 
  'Decking needs cleaning and staining', 
  'Guttering blocked with leaves',
  'Fence panel blown down in storm',
  'New shelf needs installing',
  'Radiator not heating up',
  'Door lock sticking',
  'Tiling repair in bathroom'
];

export function seedLeadPool() {
  const count = db.prepare('SELECT COUNT(*) as count FROM lead_pool').get() as { count: number };
  
  if (count.count > 0) return;

  console.log('Seeding handyman lead pool...');
  const stmt = db.prepare(`
    INSERT INTO lead_pool (id, contact_name, phone, email, industry, source, address, issue, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (let i = 0; i < 100; i++) {
    const industry = industries[Math.floor(Math.random() * industries.length)];
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const location = locations[Math.floor(Math.random() * locations.length)];
    const issue = issues[Math.floor(Math.random() * issues.length)];
    const source = sources[Math.floor(Math.random() * sources.length)];
    const address = `${Math.floor(Math.random() * 150) + 1} High Street, ${location}`;
    
    stmt.run(
      uuidv4(),
      `${firstName} ${lastName}`,
      `07${Math.floor(100000000 + Math.random() * 900000000)}`,
      `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.co.uk`,
      industry,
      source,
      address,
      issue,
      new Date().toISOString()
    );
  }
  console.log('Handyman lead pool seeded.');
}
