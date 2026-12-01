import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_CHAPTERS, DOMAINS } from './curriculum';

const EXPECTED_DOMAIN_COUNTS: Record<string, number> = {
  grammaire: 20,
  conjugaison: 17,
  orthographe: 19,
  lexique: 20,
  lecture: 4,
};

test('curriculum contains 5 domains, 80 unique chapters, and all numbered chapters 1..66', () => {
  assert.equal(DOMAINS.length, 5);
  assert.equal(ALL_CHAPTERS.length, 80);

  const chapterIds = new Set(ALL_CHAPTERS.map((c) => c.id));
  assert.equal(chapterIds.size, ALL_CHAPTERS.length);

  const badgeIds = new Set(ALL_CHAPTERS.map((c) => c.badge.id));
  assert.equal(badgeIds.size, ALL_CHAPTERS.length, 'All chapter badge IDs must be unique');

  for (const domain of DOMAINS) {
    const chapters = ALL_CHAPTERS.filter((c) => c.domainId === domain.id);
    assert.equal(
      chapters.length,
      EXPECTED_DOMAIN_COUNTS[domain.id],
      `Domain ${domain.id} should have ${EXPECTED_DOMAIN_COUNTS[domain.id]} chapters`,
    );
  }

  const numberLabels = new Set(ALL_CHAPTERS.map((c) => c.numberLabel));
  for (let n = 1; n <= 66; n++) {
    assert.ok(
      numberLabels.has(String(n)),
      `Missing numbered textbook chapter ${n}`,
    );
  }
});

test('every chapter has a complete lesson and exactly 5 multi-step valid exercises (400 total)', () => {
  const exerciseIds = new Set<string>();

  for (const chapter of ALL_CHAPTERS) {
    assert.ok(chapter.lesson.sections.length >= 2, `${chapter.id} lesson needs >= 2 sections`);
    assert.ok(chapter.lesson.callouts.length >= 2, `${chapter.id} lesson needs >= 2 callouts`);
    assert.equal(chapter.exercises.length, 5, `${chapter.id} must have exactly 5 exercises`);

    for (const ex of chapter.exercises) {
      assert.equal(exerciseIds.has(ex.id), false, `Duplicate exercise id: ${ex.id}`);
      exerciseIds.add(ex.id);

      switch (ex.type) {
        case 'qcm':
          assert.ok(ex.questions.length >= 3, `${ex.id} must have >= 3 QCM questions`);
          for (const q of ex.questions) {
            assert.ok(
              q.correctIndex >= 0 && q.correctIndex < q.options.length,
              `${ex.id} ${q.id} bad index`,
            );
            assert.ok(q.explanation.length > 5, `${ex.id} ${q.id} needs explanation`);
          }
          break;
        case 'vrai_faux':
          assert.ok(ex.items.length >= 3, `${ex.id} must have >= 3 Vrai/Faux items`);
          for (const it of ex.items) {
            assert.ok(it.explanation.length > 5, `${ex.id} ${it.id} needs explanation`);
          }
          break;
        case 'texte_trous':
          assert.ok(ex.items.length >= 3, `${ex.id} must have >= 3 blanks`);
          for (const it of ex.items) {
            assert.ok(it.acceptedAnswers.length >= 1, `${ex.id} ${it.id} needs acceptedAnswers`);
            if (ex.mode === 'choices') {
              assert.ok(it.choices && it.choices.length >= 2, `${ex.id} ${it.id} needs choices`);
              const hasAcceptedInChoices = it.acceptedAnswers.some((ans) =>
                it.choices!.includes(ans),
              );
              assert.ok(
                hasAcceptedInChoices,
                `${ex.id} ${it.id}: acceptedAnswers ${JSON.stringify(it.acceptedAnswers)} not in choices ${JSON.stringify(it.choices)}`,
              );
            }
          }
          break;
        case 'identification':
          assert.ok(ex.sentences.length >= 3, `${ex.id} must have >= 3 sentences`);
          for (const s of ex.sentences) {
            assert.ok(s.targetIndices.length >= 1, `${ex.id} ${s.id} needs targetIndices`);
            for (const idx of s.targetIndices) {
              assert.ok(
                idx >= 0 && idx < s.tokens.length,
                `${ex.id} ${s.id} token index ${idx} out of range (tokens.length=${s.tokens.length})`,
              );
            }
          }
          break;
        case 'association':
          assert.ok(ex.pairs.length >= 4, `${ex.id} must have >= 4 pairs`);
          break;
        case 'classement':
          assert.ok(ex.categories.length >= 2, `${ex.id} needs >= 2 categories`);
          assert.ok(ex.items.length >= 6, `${ex.id} must have >= 6 items`);
          for (const it of ex.items) {
            assert.ok(
              ex.categories.some((c) => c.id === it.categoryId),
              `${ex.id} invalid category ${it.categoryId}`,
            );
          }
          break;
        case 'ordre':
          assert.ok(ex.items.length >= 3, `${ex.id} must have >= 3 ordering items`);
          for (const it of ex.items) {
            assert.ok(it.correctOrder.length >= 3, `${ex.id} ${it.id} needs >= 3 items`);
          }
          break;
        case 'correction':
          assert.ok(ex.items.length >= 3, `${ex.id} must have >= 3 corrections`);
          for (const it of ex.items) {
            assert.ok(it.acceptedAnswers.length >= 1, `${ex.id} ${it.id} needs acceptedAnswers`);
          }
          break;
        case 'ecriture_guidee':
          assert.ok(ex.choiceSteps.length >= 2, `${ex.id} needs >= 2 choiceSteps`);
          assert.ok(ex.checks.length >= 3, `${ex.id} needs >= 3 checks`);
          break;
      }
    }
  }

  assert.equal(exerciseIds.size, 400, 'Expected exactly 400 unique exercises');
});
