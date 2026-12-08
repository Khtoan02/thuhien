const PROJECT_ID = process.env.FIRESTORE_PROJECT_ID || 'thuhien-cungmehieucon';
const BASE_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

export interface EvaluationRecord {
  id: string;
  checklist_id: string;
  checklist_title: string;
  child_name: string;
  child_age: string;
  parent_name: string;
  phone: string;
  gender: string;
  weight?: string;
  height?: string;
  risk_level: string;
  risk_title: string;
  score: number;
  summary?: string;
  advice?: string;
  extra?: Record<string, unknown>;
  created_at: string;
  created_at_iso: string;
}

export interface BookingRecord {
  id: string;
  parent_name: string;
  phone: string;
  child_name: string;
  child_age: string;
  concern: string;
  preferred_time?: string;
  status: string;
  created_at: string;
  created_at_iso: string;
}

function toFirestoreValue(val: unknown): Record<string, unknown> {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
  if (typeof val === 'string') return { stringValue: val };
  if (Array.isArray(val)) return { arrayValue: { values: val.map(toFirestoreValue) } };
  if (typeof val === 'object') {
    const fields: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      fields[k] = toFirestoreValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

function fromFirestoreValue(val: Record<string, unknown>): unknown {
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return val.booleanValue;
  if ('nullValue' in val) return null;
  if ('arrayValue' in val) {
    const arr = (val.arrayValue as { values?: Record<string, unknown>[] })?.values || [];
    return arr.map(fromFirestoreValue);
  }
  if ('mapValue' in val) {
    const fields = (val.mapValue as { fields?: Record<string, Record<string, unknown>> })?.fields || {};
    const obj: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(fields)) {
      obj[k] = fromFirestoreValue(v);
    }
    return obj;
  }
  return null;
}

export async function saveDocument(collection: string, docId: string, data: Record<string, unknown>): Promise<boolean> {
  try {
    const fields: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(data)) {
      fields[k] = toFirestoreValue(v);
    }
    const res = await fetch(`${BASE_URL}/${collection}/${encodeURIComponent(docId)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields }),
    });
    return res.ok;
  } catch (err) {
    console.warn(`Firestore saveDocument(${collection}/${docId}) failed:`, err);
    return false;
  }
}

export async function getDocument<T>(collection: string, docId: string): Promise<T | null> {
  try {
    const res = await fetch(`${BASE_URL}/${collection}/${encodeURIComponent(docId)}`, {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const doc = (await res.json()) as { fields?: Record<string, Record<string, unknown>> };
    if (!doc || !doc.fields) return null;
    const obj: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(doc.fields)) {
      obj[k] = fromFirestoreValue(v);
    }
    return obj as T;
  } catch (err) {
    console.warn(`Firestore getDocument(${collection}/${docId}) failed:`, err);
    return null;
  }
}

export async function listDocuments<T>(collection: string, pageSize = 100): Promise<T[]> {
  try {
    const res = await fetch(`${BASE_URL}/${collection}?pageSize=${pageSize}`, {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const json = (await res.json()) as {
      documents?: Array<{ name: string; fields?: Record<string, Record<string, unknown>> }>;
    };
    if (!Array.isArray(json.documents)) return [];
    return json.documents.map((doc) => {
      const obj: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(doc.fields || {})) {
        obj[k] = fromFirestoreValue(v);
      }
      return obj as T;
    });
  } catch (err) {
    console.warn(`Firestore listDocuments(${collection}) failed:`, err);
    return [];
  }
}
