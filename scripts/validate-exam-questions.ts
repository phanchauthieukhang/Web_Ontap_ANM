/**
 * Validation Script for Exam-Style Practice Questions Database (9001..9899)
 *
 * Usage:
 *   tsx scripts/validate-exam-questions.ts
 *   tsx scripts/validate-exam-questions.ts --file=src/data/exam-questions/exam-file2-part1.json
 *   tsx scripts/validate-exam-questions.ts --allow-empty
 */

import * as fs from 'fs';
import * as path from 'path';

interface Option {
  id: string;
  text: string;
  isCorrect: boolean;
  distractorRationale?: string;
}

interface Question {
  id: number;
  originalQuestion: string;
  displayQuestion: string;
  originalAnswer: string;
  answerType: 'single_choice' | 'boolean';
  questionPolarity: 'positive' | 'negative';
  topicId: string;
  topicName: string;
  conceptId: string;
  conceptName: string;
  options: Option[];
  correctOptionId: string;
  explanation: {
    correctRationale: string;
    keyTakeaway: string;
  };
  sourceReferences: string[];
  academicNote?: string;
  reviewStatus: 'verified' | 'academic_caution';
}

const VALID_TOPIC_IDS = new Set([
  'exam-file2',
  'exam-slide-1',
  'exam-slide-2',
  'exam-slide-3',
  'exam-slide-4',
  'exam-slide-5',
  'exam-slide-6',
  'exam-slide-7',
  'exam-law',
]);

function getIdRange(topicId: string): [number, number] | null {
  if (topicId === 'exam-file2') return [9001, 9070];
  if (topicId === 'exam-law') return [9801, 9899];
  const match = /^exam-slide-(\d+)$/.exec(topicId);
  if (!match) return null;
  const n = Number(match[1]);
  if (n < 1 || n > 7) return null;
  const base = 9000 + n * 100;
  return [base + 1, base + 99];
}

function isSingleWord(text: string): boolean {
  return text.trim().split(/\s+/).length === 1;
}

const PAGE_REF_REGEX = /\(\s*(tr|sl|trang)\.?\s*\d+[^)]*\)/i;

function runExamValidation() {
  const args = process.argv.slice(2);
  const fileArg = args.find((a) => a.startsWith('--file='));
  const allowEmpty = args.includes('--allow-empty');

  const isSingleFileMode = Boolean(fileArg);
  const targetRelPath = fileArg
    ? fileArg.slice('--file='.length)
    : path.join('src', 'data', 'exam-questions.json');
  const filePath = path.isAbsolute(targetRelPath)
    ? targetRelPath
    : path.join(process.cwd(), targetRelPath);

  console.log('--- STARTING EXAM-STYLE QUESTION BANK VALIDATION ---');
  console.log(`[INFO] File: ${targetRelPath} | allowEmpty: ${allowEmpty}`);

  if (!fs.existsSync(filePath)) {
    console.error(`ERROR: File not found at ${filePath}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(filePath, 'utf-8');
  const questions: Question[] = JSON.parse(raw);
  if (!Array.isArray(questions)) {
    console.error('[FAIL] Question file must be a JSON array.');
    process.exit(1);
  }

  let errors = 0;
  let warnings = 0;

  if (questions.length === 0) {
    if (allowEmpty) {
      console.log('[PASS] File is empty and --allow-empty is enabled.');
      console.log('--- EXAM-STYLE QUESTION BANK VALIDATION PASSED ---');
      return;
    }
    console.error('[FAIL] Exam question file is empty.');
    process.exit(1);
  }

  const seenIds = new Set<number>();
  const countByTopic: Record<string, number> = {};
  const cautionByTopic: Record<string, number> = {};
  const keyDistByTopic: Record<string, Record<string, number>> = {};
  const singleChoiceCountByTopic: Record<string, number> = {};
  const longestCorrectByTopic: Record<string, number> = {};

  questions.forEach((q) => {
    if (typeof q.id !== 'number' || q.id < 9001 || q.id > 9899) {
      console.error(`[FAIL] Q${q.id}: Exam question ID must be in range 9001..9899.`);
      errors++;
    }
    if (seenIds.has(q.id)) {
      console.error(`[FAIL] Duplicate exam question ID: ${q.id}.`);
      errors++;
    }
    seenIds.add(q.id);

    if (!VALID_TOPIC_IDS.has(q.topicId)) {
      console.error(`[FAIL] Q${q.id}: Invalid topicId '${q.topicId}'.`);
      errors++;
    } else {
      const range = getIdRange(q.topicId);
      if (range && (q.id < range[0] || q.id > range[1])) {
        console.error(
          `[FAIL] Q${q.id}: ID out of range for topicId '${q.topicId}' (expected ${range[0]}..${range[1]}).`
        );
        errors++;
      }
    }

    countByTopic[q.topicId] = (countByTopic[q.topicId] || 0) + 1;
    if (q.reviewStatus === 'academic_caution') {
      cautionByTopic[q.topicId] = (cautionByTopic[q.topicId] || 0) + 1;
    }

    if (!q.displayQuestion || !q.originalQuestion || !q.originalAnswer) {
      console.error(`[FAIL] Q${q.id}: Missing displayQuestion, originalQuestion, or originalAnswer.`);
      errors++;
    } else {
      if (q.displayQuestion.includes('•') || q.originalQuestion.includes('•')) {
        console.error(`[FAIL] Q${q.id}: Question text must not contain bullet character '•'.`);
        errors++;
      }
      if (PAGE_REF_REGEX.test(q.displayQuestion) || PAGE_REF_REGEX.test(q.originalQuestion)) {
        console.error(`[FAIL] Q${q.id}: Question text must not contain inline page references like (tr. X).`);
        errors++;
      }
    }

    if (q.reviewStatus === 'verified' && q.academicNote) {
      console.error(`[FAIL] Q${q.id}: verified question must not have academicNote.`);
      errors++;
    }
    if (q.reviewStatus === 'academic_caution' && !q.academicNote?.trim()) {
      console.error(`[FAIL] Q${q.id}: academic_caution question must include non-empty academicNote.`);
      errors++;
    }

    const expectedOptionCount = q.answerType === 'boolean' ? 2 : 4;
    if (!Array.isArray(q.options) || q.options.length !== expectedOptionCount) {
      console.error(
        `[FAIL] Q${q.id}: Expected ${expectedOptionCount} options for ${q.answerType}, got ${q.options?.length ?? 0}.`
      );
      errors++;
    } else {
      const correctOpts = q.options.filter((o) => o.isCorrect);
      if (correctOpts.length !== 1) {
        console.error(`[FAIL] Q${q.id}: Expected exactly 1 correct option, got ${correctOpts.length}.`);
        errors++;
      } else {
        const correctOpt = correctOpts[0];
        if (correctOpt.id !== q.correctOptionId) {
          console.error(
            `[FAIL] Q${q.id}: correctOptionId (${q.correctOptionId}) does not match isCorrect option (${correctOpt.id}).`
          );
          errors++;
        }
        if (correctOpt.text.trim() !== q.originalAnswer.trim()) {
          console.error(
            `[FAIL] Q${q.id}: originalAnswer ("${q.originalAnswer}") does not match correct option text ("${correctOpt.text}").`
          );
          errors++;
        }
      }

      q.options.forEach((opt) => {
        if (opt.text.includes('•')) {
          console.error(`[FAIL] Q${q.id} option ${opt.id}: Option text must not contain '•'.`);
          errors++;
        }
        if (PAGE_REF_REGEX.test(opt.text)) {
          console.error(`[FAIL] Q${q.id} option ${opt.id}: Option text must not contain inline page references.`);
          errors++;
        }
        if (!opt.isCorrect && !opt.distractorRationale?.trim()) {
          console.error(`[FAIL] Q${q.id} option ${opt.id}: Missing distractorRationale.`);
          errors++;
        }
      });

      if (q.answerType === 'single_choice' && correctOpts.length === 1) {
        if (!keyDistByTopic[q.topicId]) {
          keyDistByTopic[q.topicId] = { A: 0, B: 0, C: 0, D: 0 };
        }
        keyDistByTopic[q.topicId][correctOpts[0].id] =
          (keyDistByTopic[q.topicId][correctOpts[0].id] || 0) + 1;

        const allSingleWord = q.options.every((o) => isSingleWord(o.text));
        if (!allSingleWord) {
          const correctLen = correctOpts[0].text.trim().length;
          const wrongLens = q.options.filter((o) => !o.isCorrect).map((o) => o.text.trim().length);
          const avgWrongLen = wrongLens.reduce((sum, len) => sum + len, 0) / wrongLens.length;
          const maxWrongLen = Math.max(...wrongLens);

          singleChoiceCountByTopic[q.topicId] = (singleChoiceCountByTopic[q.topicId] || 0) + 1;
          if (correctLen > maxWrongLen) {
            longestCorrectByTopic[q.topicId] = (longestCorrectByTopic[q.topicId] || 0) + 1;
          }

          if (avgWrongLen > 0 && correctLen > avgWrongLen * 1.25) {
            console.warn(
              `[WARN] Q${q.id} (${q.topicId}): Correct option length (${correctLen}) > 1.25x avg wrong length (${avgWrongLen.toFixed(1)}).`
            );
            warnings++;
          }
        }
      }
    }

    if (!q.explanation?.correctRationale?.trim() || !q.explanation?.keyTakeaway?.trim()) {
      console.error(`[FAIL] Q${q.id}: Missing explanation.correctRationale or keyTakeaway.`);
      errors++;
    }

    if (!Array.isArray(q.sourceReferences) || q.sourceReferences.length === 0) {
      console.error(`[FAIL] Q${q.id}: Missing sourceReferences.`);
      errors++;
    }
  });

  Object.entries(singleChoiceCountByTopic).forEach(([topicId, totalSC]) => {
    const longest = longestCorrectByTopic[topicId] || 0;
    const ratio = totalSC > 0 ? longest / totalSC : 0;
    if (totalSC >= 8 && ratio > 0.35) {
      console.warn(
        `[WARN] ${topicId}: Correct option is strictly longest in ${longest}/${totalSC} (${(ratio * 100).toFixed(1)}%) single_choice questions (> 35%).`
      );
      warnings++;
    }
  });

  if (errors > 0) {
    console.error(`\nVALIDATION FAILED with ${errors} error(s) and ${warnings} warning(s).`);
    process.exit(1);
  }

  console.log(`[PASS] Total exam questions checked: ${questions.length}${isSingleFileMode ? ' (single file)' : ''}`);
  console.log('Distribution by topic:');
  Object.keys(countByTopic)
    .sort()
    .forEach((topicId) => {
      const scTotal = singleChoiceCountByTopic[topicId] || 0;
      const longest = longestCorrectByTopic[topicId] || 0;
      const longestPct = scTotal > 0 ? `${((longest / scTotal) * 100).toFixed(1)}%` : 'n/a';
      const dist = keyDistByTopic[topicId] || { A: 0, B: 0, C: 0, D: 0 };
      const caution = cautionByTopic[topicId] || 0;
      console.log(
        `  - ${topicId.padEnd(12)}: total=${String(countByTopic[topicId]).padStart(3)} | caution=${caution} | A=${dist.A} B=${dist.B} C=${dist.C} D=${dist.D} | longestCorrect=${longest}/${scTotal} (${longestPct})`
      );
    });

  if (warnings > 0) {
    console.log(`[INFO] Completed with ${warnings} warning(s).`);
  }
  console.log('--- EXAM-STYLE QUESTION BANK VALIDATION PASSED ---');
}

runExamValidation();
