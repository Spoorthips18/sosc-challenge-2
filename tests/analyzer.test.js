import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeFeedback, splitIntoSegments } from '../src/analyzer.js';

const GIT_SAMPLE = `Thanks for the PR! A few things before we can merge:

Please rebase your branch onto the latest main — there's a merge conflict in \`src/utils/format.js\`.
Also squash your commits into one and force-push with \`--force-with-lease\`.
The CI checks are failing on lint; please run \`npm run lint\` and fix the issues.
Could you also add a unit test for the empty-input edge case?`;

test('splits paragraphs, bullets, and sentences without breaking inline code', () => {
  const segments = splitIntoSegments(
    'Could you rename `getData` to `fetchUserData`? The name is unclear, e.g. it returns a list.\n\n- Nit: use snake_case.\n- Update the README.',
  );
  assert.equal(segments.length, 4);
  assert.match(segments[0], /`getData`/);
  assert.match(segments[1], /e\.g\. it returns a list/);
  assert.match(segments[2], /Nit: use snake_case/);
  assert.match(segments[3], /Update the README/);
});

test('git workflow sample produces four actionable requests and skips praise/small talk', () => {
  const result = analyzeFeedback(GIT_SAMPLE);
  assert.equal(result.items.length, 4);
  assert.equal(result.summary.ignoredCount, 2);

  const titles = result.items.map((item) => item.title);
  assert.match(titles[0], /Rebase/i);
  assert.match(titles[0], /merge conflict/i);
  assert.match(titles[1], /Squash/i);
  assert.match(titles[2], /CI checks/i);
  assert.match(titles[3], /unit test/i);

  const categories = result.items.map((item) => item.category);
  assert.deepEqual(categories, ['git', 'git', 'ci', 'testing']);
});

test('rebase request includes plain explanation, safe push command, and jargon terms', () => {
  const result = analyzeFeedback(GIT_SAMPLE);
  const rebase = result.items[0];

  assert.equal(rebase.priority, 'high');
  assert.match(rebase.explanation, /replayed on top of/i);
  assert.match(rebase.explanation, /conflict/i);
  assert.ok(rebase.steps.some((step) => step.includes('git fetch upstream')));
  assert.ok(rebase.steps.some((step) => step.includes('git rebase upstream/main')));
  assert.ok(rebase.steps.some((step) => step.includes('git push --force-with-lease')));
  assert.ok(rebase.terms.some((term) => term.id === 'rebase'));
  assert.ok(rebase.terms.some((term) => term.id === 'merge-conflict'));
});

test('CI/lint request uses the suggested command and explains both CI and lint', () => {
  const result = analyzeFeedback(GIT_SAMPLE);
  const ci = result.items[2];

  assert.equal(ci.priority, 'high');
  assert.match(ci.explanation, /checks on your pull request failed/i);
  assert.match(ci.explanation, /style rules/i);
  assert.ok(ci.steps.some((step) => step.includes('npm run lint')));
  assert.ok(ci.terms.some((term) => term.id === 'ci'));
  assert.ok(ci.terms.some((term) => term.id === 'lint'));
});

test('file paths in inline code do not trigger unrelated jargon or intents', () => {
  const result = analyzeFeedback(
    "Please rebase your branch onto the latest main — there's a merge conflict in `src/utils/format.js`.",
  );
  assert.equal(result.items.length, 1);
  const item = result.items[0];
  assert.equal(item.category, 'git');
  assert.ok(!item.terms.some((term) => term.id === 'formatting'));
  assert.equal(item.steps.length, 5);
  assert.match(item.title, /^Rebase onto the latest main/);
});

test('a review question is explained as a question, not a code edit', () => {
  const result = analyzeFeedback('Why did you choose this approach instead of reusing the helper?');
  assert.equal(result.items.length, 1);
  assert.equal(result.items[0].category, 'question');
  assert.match(result.items[0].explanation, /asking a question/i);
  assert.equal(result.items[0].steps.length, 2);
});

test('nit comments are low priority and rename steps include both names', () => {
  const result = analyzeFeedback(
    'Could you rename `getData` to `fetchUserData`?\nNit: use snake_case for this file to match the rest of the project.',
  );
  assert.equal(result.items.length, 2);
  assert.equal(result.items[0].category, 'code');
  assert.ok(result.items[0].steps.some((step) => step.includes('Rename `getData` to `fetchUserData`')));
  assert.equal(result.items[1].priority, 'low');
  assert.ok(result.items[1].terms.some((term) => term.id === 'naming'));
});

test('tests, coverage, docs and changelog requests are separated clearly', () => {
  const result = analyzeFeedback(
    'We need tests for this new behavior, especially the regression case mentioned in the issue. Please make sure coverage doesn\'t drop below 80%.\nThe README still says the old CLI flag, so update the docs.\nAlso add a changelog entry under "Unreleased".',
  );
  assert.equal(result.items.length, 4);
  assert.deepEqual(
    result.items.map((item) => item.category),
    ['testing', 'testing', 'docs', 'docs'],
  );
  assert.match(result.items[1].explanation, /cover more/i);
  assert.ok(result.items[1].terms.some((term) => term.id === 'coverage'));
  assert.match(result.items[2].explanation, /documentation/i);
  assert.ok(result.items[3].terms.some((term) => term.id === 'changelog'));
});

test('DCO and PR housekeeping feedback are actionable process items', () => {
  const result = analyzeFeedback(
    'LGTM once the DCO sign-off is added. Please also mark the draft PR as ready for review and update the PR title to follow conventional commits.',
  );
  assert.equal(result.items.length, 2);
  assert.deepEqual(
    result.items.map((item) => item.category),
    ['process', 'process'],
  );
  assert.match(result.items[0].title, /DCO sign-off/i);
  assert.ok(result.items[0].steps.some((step) => step.includes('--signoff')));
  assert.match(result.items[1].title, /pull request/i);
  assert.ok(result.items[1].terms.some((term) => term.id === 'conventional-commits'));
  assert.ok(result.glossary.some((entry) => entry.id === 'lgtm'));
});

test('positive-only feedback returns no actionable items and a friendly summary', () => {
  const result = analyzeFeedback('Thanks so much for this! Looks good overall. LGTM!');
  assert.equal(result.items.length, 0);
  assert.equal(result.summary.ignoredCount, 3);
  assert.match(result.summary.plainSummary, /No action needed/i);
});

test('empty input returns an empty result rather than throwing', () => {
  const result = analyzeFeedback('   ');
  assert.equal(result.items.length, 0);
  assert.equal(result.summary.total, 0);
  assert.equal(result.glossary.length, 0);
  assert.equal(typeof result.summary.plainSummary, 'string');
});

test('comma-delimited git actions split into separate items and respect an explicit push', () => {
  const result = analyzeFeedback(
    "Thanks for the PR! Before we merge this PR, please rebase your branch onto the latest main, resolve the merge conflict in `src/app.js`, and squash your commits into one. Once done, push the branch.",
  );
  assert.equal(result.items.length, 4);
  assert.deepEqual(
    result.items.map((item) => item.category),
    ['git', 'git', 'git', 'git'],
  );

  const [rebase, conflict, squash, push] = result.items;
  assert.match(rebase.title, /^Rebase onto the latest main/);
  assert.match(rebase.original, /^Before we merge this PR/);
  assert.match(conflict.title, /merge conflict/i);
  assert.match(squash.title, /^Squash your commits/);
  assert.match(push.title, /^Push the branch/);

  assert.ok(squash.steps.some((step) => step.includes('git rebase -i HEAD~3')));
  assert.ok(push.steps.some((step) => step.includes('git push --force-with-lease')));
  [rebase, conflict, squash].forEach((item) => {
    assert.ok(!item.steps.some((step) => /git push/.test(step)));
  });
});

test('prohibitions and history constraints stay protective and never recommend rewrites', () => {
  const result = analyzeFeedback(
    "Do not rebase or squash your commits. The commit history must remain intact. Please also add a README section for the new option and fix the typo in `recieve` -> `receive`.",
  );
  assert.equal(result.items.length, 3);
  assert.deepEqual(
    result.items.map((item) => item.category),
    ['git', 'git', 'docs'],
  );
  assert.deepEqual(
    result.items.map((item) => item.priority),
    ['medium', 'medium', 'medium'],
  );

  const [prohibition, history, docs] = result.items;
  assert.equal(prohibition.constraint, true);
  assert.equal(history.constraint, true);
  assert.match(prohibition.title, /^Do not rebase or squash/i);
  assert.match(prohibition.explanation, /restriction/i);
  assert.match(prohibition.explanation, /rebase or squash/i);
  assert.match(history.title, /commit history must remain intact/i);

  const allConstraintText = [...prohibition.steps, ...history.steps].join(' ');
  assert.match(allConstraintText, /do not/i);
  assert.match(allConstraintText, /rebase/i);
  assert.ok(!/git fetch|git rebase|git push|--force-with-lease|git squash/i.test(allConstraintText));
  assert.equal(prohibition.terms.length, 0);
  assert.equal(history.terms.length, 0);
  assert.ok(!result.glossary.some((entry) => entry.id === 'rebase' || entry.id === 'squash'));

  assert.match(docs.explanation, /documentation/i);
  assert.ok(docs.terms.some((term) => term.id === 'docs'));
  assert.ok(!docs.steps.some((step) => /force-with-lease|git rebase|squash/i.test(step)));
});

test('rebase and squash in one clause stay cumulative and include both step sets', () => {
  const result = analyzeFeedback('Please rebase and squash your commits.');
  assert.equal(result.items.length, 1);
  const item = result.items[0];

  assert.ok(item.steps.some((step) => step.includes('git fetch upstream')));
  assert.ok(item.steps.some((step) => step.includes('git rebase upstream/main')));
  assert.ok(item.steps.some((step) => step.includes('git rebase -i HEAD~3')));
  assert.equal(item.steps.filter((step) => /git push/.test(step)).length, 1);
  assert.ok(item.steps.some((step) => step.includes('git push --force-with-lease')));
});

test('forgetful phrasing stays a positive request instead of becoming a prohibition', () => {
  const result = analyzeFeedback("Don't forget to add a unit test for the empty-input edge case.");
  assert.equal(result.items.length, 1);
  const item = result.items[0];

  assert.ok(!item.constraint);
  assert.equal(item.category, 'testing');
  assert.match(item.title, /^Add a unit test/);
  assert.ok(item.steps.some((step) => /npm test|pytest/.test(step)));
});

test('summary highlights must-fix items and themes', () => {
  const result = analyzeFeedback(GIT_SAMPLE);
  assert.equal(result.summary.total, 4);
  assert.equal(result.summary.priorities.high, 2);
  assert.match(result.summary.plainSummary, /4 requests/i);
  assert.match(result.summary.plainSummary, /must-fix/i);
  assert.match(result.summary.plainSummary, /Start with/i);
});
