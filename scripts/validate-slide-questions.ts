/**
 * Validation Script for Slide-based Questions Database (supports tiered schema & single-file mode)
 *
 * Usage:
 *   tsx scripts/validate-slide-questions.ts
 *   tsx scripts/validate-slide-questions.ts --file=src/data/slide-questions/slide-1.json --require-tier
 *   tsx scripts/validate-slide-questions.ts --require-tier
 */

import * as fs from 'fs';
import * as path from 'path';
import { SLIDES } from '../src/data/slides';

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
  tier?: 1 | 2 | 3 | 4;
  sectionId?: string;
  sequenceOrder?: number;
  relatedSlideIds?: string[];
}

const SLIDE_IDS = ['slide-1', 'slide-2', 'slide-3', 'slide-4', 'slide-5', 'slide-6', 'slide-7'];
const SLIDE_ID_SET = new Set(SLIDE_IDS);
const VALID_TOPIC_IDS = new Set([...SLIDE_IDS, 'cross-slide']);

const VALID_SECTION_IDS_BY_SLIDE: Record<string, Set<string>> = {};
for (const slide of SLIDES) {
  VALID_SECTION_IDS_BY_SLIDE[slide.id] = new Set(slide.sections.map((s) => s.id));
}

function getIdRange(topicId: string): [number, number] | null {
  if (topicId === 'cross-slide') return [8001, 8999];
  const match = /^slide-(\d+)$/.exec(topicId);
  if (!match) return null;
  const n = Number(match[1]);
  if (n < 1 || n > 7) return null;
  return [n * 1000 + 1, n * 1000 + 999];
}

function isSingleWord(text: string): boolean {
  return text.trim().split(/\s+/).length === 1;
}

function runSlideValidation() {
  const args = process.argv.slice(2);
  const fileArg = args.find((a) => a.startsWith('--file='));
  const requireTier = args.includes('--require-tier');

  const isSingleFileMode = Boolean(fileArg);
  const targetRelPath = fileArg
    ? fileArg.slice('--file='.length)
    : path.join('src', 'data', 'slide-questions.json');
  const filePath = path.isAbsolute(targetRelPath)
    ? targetRelPath
    : path.join(process.cwd(), targetRelPath);

  console.log('--- STARTING SLIDE QUESTION BANK VALIDATION ---');
  console.log(`[INFO] File: ${targetRelPath} | requireTier: ${requireTier}`);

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

  if (!isSingleFileMode && questions.length < 20) {
    console.error(`[FAIL] Expected at least 20 slide questions, got ${questions.length}.`);
    errors++;
  }

  if (isSingleFileMode && questions.length === 0 && requireTier) {
    console.error(`[FAIL] File ${targetRelPath} is empty while --require-tier is set.`);
    errors++;
  }

  const seenIds = new Set<number>();
  const countByTopic: Record<string, number> = {};
  const tierStatsByTopic: Record<
    string,
    { b1: number; b2: number; b3: number; b4: number; untiered: number }
  > = {};
  const b1SequenceByTopic: Record<string, Set<number>> = {};
  const singleChoiceCountByTopic: Record<string, number> = {};
  const longestCorrectByTopic: Record<string, number> = {};

  const ensureTopicStats = (topicId: string) => {
    if (!tierStatsByTopic[topicId]) {
      tierStatsByTopic[topicId] = { b1: 0, b2: 0, b3: 0, b4: 0, untiered: 0 };
    }
    return tierStatsByTopic[topicId];
  };

  questions.forEach((q) => {
    if (typeof q.id !== 'number' || q.id < 1001) {
      console.error(`[FAIL] Q${q.id}: Slide question ID must be >= 1001 to avoid colliding with bank IDs 1..70.`);
      errors++;
    }
    if (seenIds.has(q.id)) {
      console.error(`[FAIL] Duplicate slide question ID: ${q.id}.`);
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
    const tStats = ensureTopicStats(q.topicId);

    if (!q.displayQuestion || !q.originalQuestion || !q.originalAnswer) {
      console.error(`[FAIL] Q${q.id}: Missing question or originalAnswer text.`);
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
      } else if (correctOpts[0].id !== q.correctOptionId) {
        console.error(
          `[FAIL] Q${q.id}: correctOptionId (${q.correctOptionId}) does not match isCorrect option (${correctOpts[0].id}).`
        );
        errors++;
      }

      q.options.forEach((opt) => {
        if (!opt.isCorrect && !opt.distractorRationale) {
          console.error(`[FAIL] Q${q.id} option ${opt.id}: Missing distractorRationale.`);
          errors++;
        }
      });

      // Length balance warnings for single_choice
      if (q.answerType === 'single_choice' && correctOpts.length === 1) {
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

    if (!q.explanation?.correctRationale || !q.explanation?.keyTakeaway) {
      console.error(`[FAIL] Q${q.id}: Missing explanation.correctRationale or keyTakeaway.`);
      errors++;
    }

    if (!Array.isArray(q.sourceReferences) || q.sourceReferences.length === 0) {
      console.error(`[FAIL] Q${q.id}: Missing sourceReferences.`);
      errors++;
    }

    // Tier validation
    if (q.tier === undefined) {
      tStats.untiered++;
      if (requireTier) {
        console.error(`[FAIL] Q${q.id}: Missing required 'tier' field.`);
        errors++;
      }
    } else if (![1, 2, 3, 4].includes(q.tier)) {
      console.error(`[FAIL] Q${q.id}: Invalid tier '${String(q.tier)}' (expected 1, 2, 3, or 4).`);
      errors++;
    } else {
      if (q.tier === 1) tStats.b1++;
      if (q.tier === 2) tStats.b2++;
      if (q.tier === 3) tStats.b3++;
      if (q.tier === 4) tStats.b4++;

      if (q.tier === 4) {
        if (q.topicId !== 'cross-slide') {
          console.error(`[FAIL] Q${q.id}: tier 4 questions must use topicId 'cross-slide'.`);
          errors++;
        }
        if (!Array.isArray(q.relatedSlideIds) || q.relatedSlideIds.length < 2) {
          console.error(`[FAIL] Q${q.id}: tier 4 questions require relatedSlideIds with at least 2 slides.`);
          errors++;
        } else {
          const uniqueSlides = new Set(q.relatedSlideIds);
          if (uniqueSlides.size !== q.relatedSlideIds.length) {
            console.error(`[FAIL] Q${q.id}: relatedSlideIds contains duplicates.`);
            errors++;
          }
          q.relatedSlideIds.forEach((sid) => {
            if (!SLIDE_ID_SET.has(sid)) {
              console.error(`[FAIL] Q${q.id}: Invalid slide ID '${sid}' in relatedSlideIds.`);
              errors++;
            }
          });
        }
      } else {
        if (q.topicId === 'cross-slide') {
          console.error(`[FAIL] Q${q.id}: topicId 'cross-slide' must use tier 4 (got ${q.tier}).`);
          errors++;
        }

        const validSections = VALID_SECTION_IDS_BY_SLIDE[q.topicId];
        if (q.tier === 1) {
          if (!q.sectionId || !validSections?.has(q.sectionId)) {
            console.error(
              `[FAIL] Q${q.id}: tier 1 requires a valid sectionId for '${q.topicId}' (got '${q.sectionId ?? ''}').`
            );
            errors++;
          }
          if (
            typeof q.sequenceOrder !== 'number' ||
            !Number.isInteger(q.sequenceOrder) ||
            q.sequenceOrder < 1
          ) {
            console.error(
              `[FAIL] Q${q.id}: tier 1 requires a positive integer sequenceOrder (got '${String(q.sequenceOrder)}').`
            );
            errors++;
          } else {
            if (!b1SequenceByTopic[q.topicId]) {
              b1SequenceByTopic[q.topicId] = new Set<number>();
            }
            if (b1SequenceByTopic[q.topicId].has(q.sequenceOrder)) {
              console.error(
                `[FAIL] Q${q.id}: Duplicate tier 1 sequenceOrder ${q.sequenceOrder} in '${q.topicId}'.`
              );
              errors++;
            }
            b1SequenceByTopic[q.topicId].add(q.sequenceOrder);
          }
        } else if (q.sectionId && validSections && !validSections.has(q.sectionId)) {
          console.error(
            `[FAIL] Q${q.id}: Invalid sectionId '${q.sectionId}' for '${q.topicId}'.`
          );
          errors++;
        }
      }
    }
  });

  // Topic-level longest-correct warnings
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

  console.log(`[PASS] Total questions checked: ${questions.length}`);
  console.log('Distribution by topic & tier:');
  Object.keys(countByTopic)
    .sort()
    .forEach((topicId) => {
      const s = tierStatsByTopic[topicId];
      const scTotal = singleChoiceCountByTopic[topicId] || 0;
      const longest = longestCorrectByTopic[topicId] || 0;
      const longestPct = scTotal > 0 ? `${((longest / scTotal) * 100).toFixed(1)}%` : 'n/a';
      console.log(
        `  - ${topicId.padEnd(11)}: total=${String(countByTopic[topicId]).padStart(3)} | B1=${s.b1} B2=${s.b2} B3=${s.b3} B4=${s.b4} untiered=${s.untiered} | longestCorrect=${longest}/${scTotal} (${longestPct})`
      );
    });

  if (warnings > 0) {
    console.log(`[INFO] Completed with ${warnings} warning(s).`);
  }
  console.log('--- SLIDE QUESTION BANK VALIDATION PASSED ---');
}

runSlideValidation();
