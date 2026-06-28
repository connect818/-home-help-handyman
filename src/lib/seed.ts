import { v4 as uuidv4 } from 'uuid';
import { Industry, Source, Lead } from './types';

const firstNames = ['James','Mary','Robert','Patricia','John','Jennifer','Michael','Linda','William','Elizabeth','David','Susan','Richard','Jessica','Joseph','Sarah','Thomas','Karen','Charles','Lisa','Christopher','Margaret','Daniel','Betty','Matthew','Sandra','Anthony','Ashley','Mark','Dorothy'];
const lastNames = ['Smith','Jones','Taylor','Brown','Williams','Wilson','Johnson','Davies','Robinson','Wright','Thompson','Evans','Walker','White','Roberts','Green','Hall','Wood','Jackson','Clarke','Patel','Khan','Ali','Singh','Begum','Hussain','Ahmed','Kaur','Grant','Mason'];
const streets = ['High Street','Station Road','The Green','Park Lane','Church Street','Main Street','Oak Road','Mill Lane','New Road','School Lane','Victoria Road','London Road','Springfield Road','Kingsway','Queens Road','Sutton Lane','Maple Drive','Cedar Close','Elm Avenue','Willow Way'];

const issues = [
  'Leaking tap in kitchen', 'Broken light switch', 'Peeling paint on exterior wall',
  'Hinge broken on kitchen cabinet', 'Overgrown garden needs clearing', 'Toilet not flushing',
  'Flickering lights in hallway', 'Decking needs cleaning and staining', 'Guttering blocked',
  'Fence panel blown down', 'New shelf needs installing', 'Radiator not heating up',
  'Door lock sticking', 'Tiling repair in bathroom', 'Water pressure low in shower',
  'Sink drain blocked', 'Wall socket not working', 'Shed door hinge broken',
  'Garden tap leaking', 'Loose roof tile', 'Plaster crack in ceiling',
  'Wardrobe door misaligned', 'Extractor fan not working', 'Cracked window seal',
  'Patio slab uneven', 'Garden fence rotting', 'Bath sealant needs replacing',
  'Smoke alarm beeping', 'Door frame damaged', 'Dripping shower head'
];

const industries: Industry[] = ['Plumbing', 'Electrical', 'Painting', 'Carpentry', 'Gardening'];
const sources: Source[] = ['Facebook', 'Nextdoor', 'Google Search', 'Referral', 'Recommendation'];

// Coventry-area postcodes
const postcodes = ['CV1 2','CV1 3','CV1 4','CV2 1','CV2 2','CV3 1','CV3 2','CV3 3','CV4 7','CV4 8','CV5 6','CV5 7','CV6 1','CV6 2','CV6 3','CV7 8','CV7 9'];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generatePhone(): string {
  return `07${Math.floor(100000000 + Math.random() * 900000000)}`;
}

function generateEmail(firstName: string, lastName: string): string {
  const domains = ['gmail.com', 'yahoo.co.uk', 'hotmail.com', 'outlook.com', 'btinternet.com'];
  return `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${randomItem(domains)}`;
}

function generateAddress(): string {
  const number = Math.floor(Math.random() * 200) + 1;
  const street = randomItem(streets);
  const postcode = randomItem(postcodes);
  return `${number} ${street}, Coventry ${postcode}`;
}

export function generateLeadPool(): Lead[] {
  const pool: Lead[] = [];
  const usedCombos = new Set<string>();

  for (let i = 0; i < 110; i++) {
    let firstName: string, lastName: string, combo: string;
    do {
      firstName = randomItem(firstNames);
      lastName = randomItem(lastNames);
      combo = `${firstName}-${lastName}`;
    } while (usedCombos.has(combo));
    usedCombos.add(combo);

    const industry = randomItem(industries);
    const source = randomItem(sources);

    pool.push({
      id: uuidv4(),
      contact_name: `${firstName} ${lastName}`,
      phone: generatePhone(),
      email: generateEmail(firstName, lastName),
      address: generateAddress(),
      issue: randomItem(issues),
      industry,
      source,
      status: 'new',
      notes: '',
      created_at: new Date().toISOString(),
    });
  }

  return pool;
}
