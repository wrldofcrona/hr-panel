import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const dbName = process.env.DB_NAME || 'hr_dss_db';

let client;
let db;

function normalizeIndexKey(key) {
  return JSON.stringify(Object.entries(key || {}).sort(([a], [b]) => a.localeCompare(b)));
}

async function ensureTextIndex(collection, desiredKey, options = {}) {
  let indexes = [];
  try {
    indexes = await collection.indexes();
  } catch (error) {
    if (error?.code === 26 || error?.codeName === 'NamespaceNotFound') {
      await collection.createIndex(desiredKey, options);
      return;
    }
    throw error;
  }

  const desiredKeyNorm = normalizeIndexKey(desiredKey);

  const sameTextIndex = indexes.find((idx) => idx.key && normalizeIndexKey(idx.key) === desiredKeyNorm);
  if (sameTextIndex) return;

  const conflictingTextIndexes = indexes.filter((idx) => idx.key && Object.prototype.hasOwnProperty.call(idx.key, '_fts'));
  for (const idx of conflictingTextIndexes) {
    if (idx.name !== '_id_') {
      await collection.dropIndex(idx.name);
    }
  }

  await collection.createIndex(desiredKey, options);
}

export async function getDb() {
  if (db) return db;
  client = new MongoClient(uri);
  await client.connect();
  db = client.db(dbName);

  await ensureTextIndex(
    db.collection('candidates'),
    { fullName: 'text', skills: 'text', desiredPosition: 'text' },
    {
      name: 'candidate_text_search',
      weights: { fullName: 3, desiredPosition: 2, skills: 2 },
      default_language: 'english'
    }
  );

  await ensureTextIndex(
    db.collection('hr_documents'),
    { title: 'text', type: 'text', tags: 'text', relatedPerson: 'text', summary: 'text', content: 'text' },
    {
      name: 'hr_documents_text_search',
      weights: { title: 3, type: 2, tags: 2, relatedPerson: 2, summary: 1, content: 1 },
      default_language: 'english'
    }
  );

  await ensureTextIndex(
    db.collection('vacancies'),
    { title: 'text', department: 'text', requiredSkills: 'text', description: 'text' },
    {
      name: 'vacancies_text_search',
      weights: { title: 3, department: 2, requiredSkills: 2, description: 1 },
      default_language: 'english'
    }
  );

  return db;
}
