/**
 * Split / Merge Script for Slide-based Questions Database
 *
 * Source files (zero-conflict for parallel subagents):
 *   src/data/slide-questions/slide-1.json .. slide-7.json
 *   src/data/slide-questions/cross-slide.json
 *
 * Generated combined file (consumed by the Web app):
 *   src/data/slide-questions.json
 *
 * Usage:
 *   tsx scripts/merge-slide-questions.ts              # Merge 8 source files -> slide-questions.json
 *   tsx scripts/merge-slide-questions.ts --init-split # One-time split from slide-questions.json -> 8 source files
 */

import * as fs from 'fs';
import * as path from 'path';

const SOURCE_ORDER = [
  'slide-1',
  'slide-2',
  'slide-3',
  'slide-4',
  'slide-5',
  'slide-6',
  'slide-7',
  'cross-slide',
] as const;

interface MinimalQuestion {
  id: number;
  topicId: string;
}

function getPaths() {
  const dataDir = path.join(process.cwd(), 'src', 'data');
  const splitDir = path.join(dataDir, 'slide-questions');
  const combinedPath = path.join(dataDir, 'slide-questions.json');
  return { splitDir, combinedPath };
}

function initSplit() {
  const { splitDir, combinedPath } = getPaths();
  if (!fs.existsSync(combinedPath)) {
    console.error(`ERROR: Combined file not found at ${combinedPath}`);
    process.exit(1);
  }

  fs.mkdirSync(splitDir, { recursive: true });
  const raw = fs.readFileSync(combinedPath, 'utf-8');
  const allQuestions: MinimalQuestion[] = JSON.parse(raw);

  const buckets = new Map<string, MinimalQuestion[]>();
  SOURCE_ORDER.forEach((key) => buckets.set(key, []));

  for (const q of allQuestions) {
    if (!buckets.has(q.topicId)) {
      console.error(`ERROR: Question ID ${q.id} has unknown topicId '${q.topicId}'.`);
      process.exit(1);
    }
    buckets.get(q.topicId)!.push(q);
  }

  console.log('--- INITIALIZING SPLIT OF slide-questions.json ---');
  for (const key of SOURCE_ORDER) {
    const list = (buckets.get(key) || []).sort((a, b) => a.id - b.id);
    const outPath = path.join(splitDir, `${key}.json`);
    fs.writeFileSync(outPath, `${JSON.stringify(list, null, 2)}\n`, 'utf-8');
    console.log(`[SPLIT] ${key}.json: ${list.length} questions`);
  }
  console.log('--- INIT SPLIT COMPLETED ---');
}

function mergeAll() {
  const { splitDir, combinedPath } = getPaths();
  if (!fs.existsSync(splitDir)) {
    console.error(`ERROR: Split directory not found at ${splitDir}. Run with --init-split first.`);
    process.exit(1);
  }

  const merged: MinimalQuestion[] = [];
  const seenIds = new Set<number>();

  console.log('--- MERGING SLIDE QUESTION SOURCE FILES ---');
  for (const key of SOURCE_ORDER) {
    const filePath = path.join(splitDir, `${key}.json`);
    if (!fs.existsSync(filePath)) {
      console.error(`ERROR: Missing source file ${filePath}`);
      process.exit(1);
    }

    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed: MinimalQuestion[] = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      console.error(`ERROR: ${key}.json must contain a JSON array.`);
      process.exit(1);
    }

    const sorted = [...parsed].sort((a, b) => a.id - b.id);
    for (const q of sorted) {
      if (seenIds.has(q.id)) {
        console.error(`ERROR: Duplicate question ID ${q.id} found while merging ${key}.json.`);
        process.exit(1);
      }
      seenIds.add(q.id);
      merged.push(q);
    }
    console.log(`[READ] ${key}.json: ${sorted.length} questions`);
  }

  fs.writeFileSync(combinedPath, `${JSON.stringify(merged, null, 2)}\n`, 'utf-8');
  console.log(`[DONE] Wrote ${merged.length} questions -> src/data/slide-questions.json`);
}

if (process.argv.includes('--init-split')) {
  initSplit();
} else {
  mergeAll();
}
