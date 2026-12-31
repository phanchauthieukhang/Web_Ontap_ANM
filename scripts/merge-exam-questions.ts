/**
 * Merge Script for Exam-Style Practice Questions Database (234 questions)
 *
 * Source files (zero-conflict for parallel swarm workers):
 *   src/data/exam-questions/exam-file2-part1.json  (9001..9035)
 *   src/data/exam-questions/exam-file2-part2.json  (9036..9070)
 *   src/data/exam-questions/exam-slide-1.json .. exam-slide-7.json (9101..9720)
 *   src/data/exam-questions/exam-law.json          (9801..9824)
 *
 * Generated combined file:
 *   src/data/exam-questions.json
 */

import * as fs from 'fs';
import * as path from 'path';

const SOURCE_FILES = [
  'exam-file2-part1.json',
  'exam-file2-part2.json',
  'exam-slide-1.json',
  'exam-slide-2.json',
  'exam-slide-3.json',
  'exam-slide-4.json',
  'exam-slide-5.json',
  'exam-slide-6.json',
  'exam-slide-7.json',
  'exam-law.json',
] as const;

interface MinimalQuestion {
  id: number;
  topicId: string;
}

function mergeAll() {
  const dataDir = path.join(process.cwd(), 'src', 'data');
  const splitDir = path.join(dataDir, 'exam-questions');
  const combinedPath = path.join(dataDir, 'exam-questions.json');

  if (!fs.existsSync(splitDir)) {
    console.error(`ERROR: Split directory not found at ${splitDir}`);
    process.exit(1);
  }

  const merged: MinimalQuestion[] = [];
  const seenIds = new Set<number>();

  console.log('--- MERGING EXAM-STYLE QUESTION SOURCE FILES ---');
  for (const fileName of SOURCE_FILES) {
    const filePath = path.join(splitDir, fileName);
    if (!fs.existsSync(filePath)) {
      console.error(`ERROR: Missing source file ${filePath}`);
      process.exit(1);
    }

    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed: MinimalQuestion[] = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      console.error(`ERROR: ${fileName} must contain a JSON array.`);
      process.exit(1);
    }

    const sorted = [...parsed].sort((a, b) => a.id - b.id);
    for (const q of sorted) {
      if (seenIds.has(q.id)) {
        console.error(`ERROR: Duplicate question ID ${q.id} found while merging ${fileName}.`);
        process.exit(1);
      }
      seenIds.add(q.id);
      merged.push(q);
    }
    console.log(`[READ] ${fileName}: ${sorted.length} questions`);
  }

  merged.sort((a, b) => a.id - b.id);
  fs.writeFileSync(combinedPath, `${JSON.stringify(merged, null, 2)}\n`, 'utf-8');
  console.log(`[DONE] Wrote ${merged.length} questions -> src/data/exam-questions.json`);
}

mergeAll();
