/**
 * Validation Script for Slide-based Questions Database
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
  reviewStatus: 'verified' | 'academic_caution';
}

const VALID_SLIDE_IDS = new Set([
  'slide-1',
  'slide-2',
  'slide-3',
  'slide-4',
  'slide-5',
  'slide-6',
  'slide-7',
]);

function runSlideValidation() {
  console.log('--- STARTING SLIDE QUESTION BANK VALIDATION ---');
  const filePath = path.join(process.cwd(), 'src', 'data', 'slide-questions.json');
  if (!fs.existsSync(filePath)) {
    console.error(`ERROR: File not found at ${filePath}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(filePath, 'utf-8');
  const questions: Question[] = JSON.parse(raw);
  let errors = 0;

  if (questions.length < 20) {
    console.error(`[FAIL] Expected at least 20 slide questions, got ${questions.length}.`);
    errors++;
  }

  const seenIds = new Set<number>();
  const countBySlide: Record<string, number> = {};

  questions.forEach((q) => {
    if (q.id < 1001) {
      console.error(`[FAIL] Q${q.id}: Slide question ID must be >= 1001 to avoid colliding with bank IDs 1..70.`);
      errors++;
    }
    if (seenIds.has(q.id)) {
      console.error(`[FAIL] Duplicate slide question ID: ${q.id}.`);
      errors++;
    }
    seenIds.add(q.id);

    if (!VALID_SLIDE_IDS.has(q.topicId)) {
      console.error(`[FAIL] Q${q.id}: Invalid topicId '${q.topicId}'.`);
      errors++;
    }
    countBySlide[q.topicId] = (countBySlide[q.topicId] || 0) + 1;

    if (!q.displayQuestion || !q.originalQuestion || !q.originalAnswer) {
      console.error(`[FAIL] Q${q.id}: Missing question or originalAnswer text.`);
      errors++;
    }

    const expectedOptionCount = q.answerType === 'boolean' ? 2 : 4;
    if (q.options.length !== expectedOptionCount) {
      console.error(
        `[FAIL] Q${q.id}: Expected ${expectedOptionCount} options for ${q.answerType}, got ${q.options.length}.`
      );
      errors++;
    }

    const correctOpts = q.options.filter((o) => o.isCorrect);
    if (correctOpts.length !== 1) {
      console.error(`[FAIL] Q${q.id}: Expected exactly 1 correct option, got ${correctOpts.length}.`);
      errors++;
    } else if (correctOpts[0].id !== q.correctOptionId) {
      console.error(
        `[FAIL] Q${q.id}: correctOptionId (${q.correctOptionId}) does not match isCorrect option (${correctOpts[0].id}).`
      );
      errors++;
    }

    if (!q.explanation?.correctRationale || !q.explanation?.keyTakeaway) {
      console.error(`[FAIL] Q${q.id}: Missing explanation.correctRationale or keyTakeaway.`);
      errors++;
    }

    if (!Array.isArray(q.sourceReferences) || q.sourceReferences.length === 0) {
      console.error(`[FAIL] Q${q.id}: Missing sourceReferences.`);
      errors++;
    }

    q.options.forEach((opt) => {
      if (!opt.isCorrect && !opt.distractorRationale) {
        console.error(`[FAIL] Q${q.id} option ${opt.id}: Missing distractorRationale.`);
        errors++;
      }
    });
  });

  if (errors > 0) {
    console.error(`\nVALIDATION FAILED with ${errors} error(s).`);
    process.exit(1);
  }

  console.log(`[PASS] Total slide questions: ${questions.length}`);
  Object.entries(countBySlide).forEach(([slideId, count]) => {
    console.log(`[PASS] ${slideId}: ${count} questions`);
  });
  console.log('--- SLIDE QUESTION BANK VALIDATION PASSED ---');
}

runSlideValidation();
