import dotenv from 'dotenv';
import { getDb } from './db.js';
import { candidates, documents, vacancies } from './seed-data.js';
import { normalizeCandidate, normalizeDocument, normalizeVacancy } from './utils.js';

dotenv.config();

async function seed() {
  const db = await getDb();
  await db.collection('candidates').deleteMany({});
  await db.collection('hr_documents').deleteMany({});
  await db.collection('vacancies').deleteMany({});

  await db.collection('candidates').insertMany(candidates.map(normalizeCandidate));
  await db.collection('hr_documents').insertMany(documents.map(normalizeDocument));
  await db.collection('vacancies').insertMany(vacancies.map(normalizeVacancy));

  console.log('Seed completed successfully');
  process.exit(0);
}

seed().catch((error) => {
  console.error('Seed error:', error);
  process.exit(1);
});
