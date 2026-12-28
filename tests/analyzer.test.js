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
  assert.equal(result.items.length, 4);
  assert.deepEqual(
    result.items.map((item) => item.category),
    ['git', 'git', 'docs', 'docs'],
  );
  assert.deepEqual(
    result.items.map((item) => item.priority),
    ['medium', 'medium', 'medium', 'medium'],
  );

  const [prohibition, history, docs, typo] = result.items;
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
  assert.match(docs.title, /README/i);
  assert.ok(docs.terms.some((term) => term.id === 'docs'));
  assert.ok(!docs.steps.some((step) => /force-with-lease|git rebase|squash|misspelled/i.test(step)));

  assert.ok(!typo.constraint);
  assert.match(typo.title, /typo/i);
  assert.match(typo.explanation, /spelled or written incorrectly/i);
  assert.ok(!/typo/i.test(typo.explanation));
  assert.ok(typo.steps.some((step) => /misspelled|spelling/i.test(step)));
  assert.ok(typo.terms.some((term) => term.id === 'typo'));
  assert.ok(!typo.steps.some((step) => /force-with-lease|git rebase|squash/i.test(step)));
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

test('passive prohibitions about rewriting history remain constraints', () => {
  const result = analyzeFeedback('This branch should not be rebased or squashed. The history must never be rewritten.');
  assert.equal(result.items.length, 2);
  result.items.forEach((item) => {
    assert.equal(item.constraint, true);
    assert.equal(item.priority, 'medium');
    assert.ok(!/git fetch|git rebase|git push|--force-with-lease|git rebase -i/i.test(item.steps.join(' ')));
  });
  assert.ok(result.items.some((item) => /rebase/i.test(item.steps.join(' ')) && /squash/i.test(item.steps.join(' '))));
});

test('implicit defect reports become actionable with plain-language explanations', () => {
  const race = analyzeFeedback('There is a race condition when two requests update the same cache entry at the same time.');
  assert.equal(race.items.length, 1);
  const raceItem = race.items[0];
  assert.ok(!raceItem.constraint);
  assert.equal(raceItem.category, 'code');
  assert.equal(raceItem.priority, 'high');
  assert.match(raceItem.title, /race condition/i);
  assert.match(raceItem.explanation, /same time|timing/i);
  assert.ok(!/race condition/i.test(raceItem.explanation));
  assert.ok(raceItem.steps.some((step) => /locking|atomic|one at a time/i.test(step)));
  assert.ok(raceItem.terms.some((term) => term.id === 'race-condition'));
  assert.ok(race.glossary.some((entry) => entry.id === 'race-condition'));

  const leak = analyzeFeedback('The cache is never cleared, which causes a memory leak.');
  assert.equal(leak.items.length, 1);
  const leakItem = leak.items[0];
  assert.ok(!leakItem.constraint);
  assert.equal(leakItem.priority, 'high');
  assert.match(leakItem.title, /memory leak/i);
  assert.match(leakItem.explanation, /never released|more and more/i);
  assert.ok(leakItem.terms.some((term) => term.id === 'memory-leak'));

  const retry = analyzeFeedback('The request handler is not idempotent, so retries create duplicate charges.');
  assert.equal(retry.items.length, 1);
  const retryItem = retry.items[0];
  assert.ok(!retryItem.constraint);
  assert.match(retryItem.title, /retries/i);
  assert.match(retryItem.explanation, /twice|once/i);
  assert.ok(!/idempotent/i.test(retryItem.explanation));
  assert.ok(retryItem.steps.some((step) => /unique key|flag|upsert/i.test(step)));
  assert.ok(retryItem.terms.some((term) => term.id === 'idempotent'));
});

test('advanced defect terminology has glossary coverage and specific next steps', () => {
  const cases = [
    {
      text: 'The promise rejection is unhandled when the fetch fails.',
      id: 'unhandled-rejection',
      explanation: /asynchronous operation can fail/i,
      step: /try\/catch|catch/i,
    },
    {
      text: 'The timeout test is flaky and fails intermittently.',
      id: 'flaky-test',
      category: 'testing',
      explanation: /passes some of the time/i,
      step: /several times|repeatedly/i,
    },
    {
      text: 'Rendering the list triggers an N+1 query for every row.',
      id: 'n-plus-one',
      explanation: /one request per item/i,
      step: /query or batch/i,
    },
    {
      text: 'The response can be null, and reading response.user will crash.',
      id: 'null-safety',
      explanation: /value can be missing/i,
      step: /default|guard/i,
    },
    {
      text: 'Two tasks take the same locks in opposite order, which can deadlock.',
      id: 'deadlock',
      explanation: /waiting for each other forever/i,
      step: /same order|timeout/i,
    },
    {
      text: 'This callback captures the loop variable in a closure, so every handler logs the last value.',
      id: 'closure',
      explanation: /inner function/i,
      step: /local variable|parameter/i,
    },
    {
      text: 'The loop uses <= and reads past the end of the array, an off-by-one error.',
      id: 'off-by-one',
      explanation: /one step too early|one step too far/i,
      step: /first item|empty input/i,
    },
  ];

  cases.forEach((sample) => {
    const result = analyzeFeedback(sample.text);
    assert.equal(result.items.length, 1, sample.id);
    const item = result.items[0];
    assert.ok(!item.constraint, sample.id);
    assert.equal(item.category, sample.category || 'code', sample.id);
    assert.ok(item.terms.some((term) => term.id === sample.id), sample.id);
    assert.ok(result.glossary.some((entry) => entry.id === sample.id), sample.id);
    assert.match(item.explanation, sample.explanation, sample.id);
    assert.ok(item.steps.some((step) => sample.step.test(step)), sample.id);
  });
});

test('code-quality tasks get plain explanations, specific steps, and glossary terms', () => {
  const result = analyzeFeedback(
    'Remove unused imports from src/app.js.\nReplace hardcoded values with named constants.\nAdd input validation for the request payload.',
  );
  assert.equal(result.items.length, 3);

  const [imports, constants, validation] = result.items;

  assert.match(imports.title, /unused imports/i);
  assert.match(imports.explanation, /nothing here uses it anymore/i);
  assert.ok(!/focused edit|Make the requested change/i.test(imports.explanation));
  assert.ok(imports.steps.some((step) => /delete the import/i.test(step)));
  assert.ok(imports.terms.some((term) => term.id === 'unused-import'));
  assert.ok(result.glossary.some((entry) => entry.id === 'unused-import'));

  assert.match(constants.title, /hardcoded values with named constants/i);
  assert.match(constants.explanation, /written directly into the code|named place/i);
  assert.ok(!/focused edit|Make the requested change/i.test(constants.explanation));
  assert.ok(constants.steps.some((step) => /clearly named constant/i.test(step)));
  assert.ok(constants.terms.some((term) => term.id === 'hardcoded-values'));
  assert.ok(constants.terms.some((term) => term.id === 'named-constants'));
  assert.ok(result.glossary.some((entry) => entry.id === 'hardcoded-values'));
  assert.ok(result.glossary.some((entry) => entry.id === 'named-constants'));

  assert.match(validation.title, /input validation/i);
  assert.match(validation.explanation, /missing, the wrong type, or out of range/i);
  assert.ok(!/focused edit|Make the requested change/i.test(validation.explanation));
  assert.ok(validation.steps.some((step) => /reject invalid input|clear message/i.test(step)));
  assert.ok(validation.terms.some((term) => term.id === 'input-validation'));
  assert.ok(result.glossary.some((entry) => entry.id === 'input-validation'));
});

test('business logic separation stays actionable when combined with an idempotency request', () => {
  const result = analyzeFeedback(
    'The request handler is not idempotent and the business logic is mixed with the presentation layer; separate them.',
  );
  assert.equal(result.items.length, 1);
  const item = result.items[0];

  assert.match(item.title, /retries/i);
  assert.match(item.title, /separate logic from presentation/i);
  assert.match(item.explanation, /twice|once/i);
  assert.match(item.explanation, /business logic|presentation layer/i);
  assert.ok(item.steps.some((step) => /unique key|flag|upsert/i.test(step)));
  assert.ok(item.steps.some((step) => /separate function, service, or module/i.test(step)));
  assert.ok(item.terms.some((term) => term.id === 'idempotent'));
  assert.ok(item.terms.some((term) => term.id === 'business-logic'));
});

test('loop query feedback maps to N+1 guidance without requiring the literal term', () => {
  const result = analyzeFeedback('Avoid unnecessary database queries inside the loop.');
  assert.equal(result.items.length, 1);
  const item = result.items[0];

  assert.ok(!item.constraint);
  assert.equal(item.category, 'code');
  assert.match(item.explanation, /one request per item|fetching everything in one go/i);
  assert.ok(!/focused edit|Make the requested change/i.test(item.explanation));
  assert.ok(item.steps.some((step) => /one query or batch/i.test(step)));
  assert.ok(item.terms.some((term) => term.id === 'n-plus-one'));
  assert.ok(result.glossary.some((entry) => entry.id === 'n-plus-one'));
});

test('conditional instructions keep conditions and link otherwise branches', () => {
  const result = analyzeFeedback(
    'If the CI tests fail, investigate the failure and fix the underlying issue. Otherwise, do not modify the test files. Only update the README if the API behavior has changed.',
  );
  assert.equal(result.items.length, 2);

  const [ci, docs] = result.items;
  assert.ok(!ci.constraint);
  assert.equal(ci.priority, 'medium');
  assert.match(ci.title, /^If the CI tests fail/i);
  assert.match(ci.explanation, /conditional/i);
  assert.match(ci.explanation, /hypothetical/i);
  assert.ok(!/An automated test is failing|One of the automated checks.*failed/i.test(ci.explanation));
  assert.ok(ci.steps.some((step) => /Check the condition first: if the CI tests fail/i.test(step)));
  assert.ok(ci.steps.some((step) => /If the condition is true, investigate the failure and fix the underlying issue/i.test(step)));
  assert.ok(ci.steps.some((step) => /"the CI tests fail" is not true, do not modify the test files/i.test(step)));
  assert.ok(!result.items.some((item) => /^Otherwise/i.test(item.title)));
  assert.ok(!ci.steps.some((step) => /^Otherwise/i.test(step)));

  assert.match(docs.title, /Only update the README if the API behavior has changed/i);
  assert.equal(docs.priority, 'medium');
  assert.ok(docs.steps.some((step) => /Check the condition first: if the API behavior has changed/i.test(step)));
  assert.ok(docs.terms.some((term) => term.id === 'docs'));
});

test('paraphrased conditional requests still bind if-not branches', () => {
  const result = analyzeFeedback(
    'When the build breaks, find the first error and repair it. If not, do not change the configuration files. Update the changelog only if the public API changes.',
  );
  assert.equal(result.items.length, 2);

  const [build, changelog] = result.items;
  assert.match(build.title, /^When the build breaks/i);
  assert.match(build.explanation, /conditional/i);
  assert.ok(
    build.steps.some((step) =>
      /"the build breaks" is not true, do not change the configuration files/i.test(step),
    ),
  );
  assert.match(changelog.title, /Update the changelog only if the public API changes/i);
  assert.ok(changelog.steps.some((step) => /Check the condition first: if the public API changes/i.test(step)));
});

test('later revisions retract conflicting rewrite requests and block force-push guidance', () => {
  const result = analyzeFeedback(
    'Please rebase your branch onto main. Actually, do not rebase it until the maintainer confirms that the existing commit history can be rewritten. For now, only fix the lint errors and update the README.',
  );
  assert.equal(result.items.length, 2);
  assert.ok(!result.items.some((item) => !item.constraint && /rebase/i.test(item.title)));

  const constraint = result.items.find((item) => item.constraint);
  assert.ok(constraint);
  assert.match(constraint.title, /^Do not rebase/i);
  assert.ok(!/actually/i.test(constraint.title));
  assert.match(constraint.explanation, /temporary hold|confirmation/i);
  assert.ok(constraint.steps.some((step) => /Wait for the approval or confirmation/i.test(step)));

  const remaining = result.items.find((item) => !item.constraint);
  assert.ok(remaining);
  assert.match(remaining.title, /lint/i);
  assert.match(remaining.title, /documentation/i);
  assert.ok(remaining.terms.some((term) => term.id === 'lint'));
  assert.ok(remaining.terms.some((term) => term.id === 'docs'));

  const allSteps = result.items.map((item) => item.steps.join(' ')).join(' ');
  assert.ok(!/git fetch|git rebase|--force-with-lease/i.test(allSteps));
});

test('paraphrased revisions hold conflicting actions and keep other work', () => {
  const result = analyzeFeedback(
    "Please squash your commits onto main. Wait, don't squash anything until the lead approves the history rewrite. Meanwhile, fix the lint errors.",
  );
  assert.equal(result.items.length, 2);
  assert.ok(!result.items.some((item) => !item.constraint && /squash/i.test(item.title)));

  const constraint = result.items.find((item) => item.constraint);
  assert.ok(constraint);
  assert.match(constraint.title, /don't squash|do not squash/i);
  assert.ok(!/^wait/i.test(constraint.title));
  assert.match(constraint.explanation, /temporary hold|confirmation/i);

  const lint = result.items.find((item) => !item.constraint);
  assert.ok(lint);
  assert.match(lint.title, /lint/i);
  assert.ok(lint.steps.some((step) => /lint\/format command/i.test(step)));

  const allSteps = result.items.map((item) => item.steps.join(' ')).join(' ');
  assert.ok(!/git rebase -i|--force-with-lease/i.test(allSteps));
});

test('a blocked rewrite is removed without dropping unrelated work in the same sentence', () => {
  const result = analyzeFeedback(
    'Please rebase the branch and update the README. Actually, do not rebase it until the maintainer approves.',
  );
  assert.equal(result.items.length, 2);

  const docs = result.items.find((item) => !item.constraint);
  assert.ok(docs);
  assert.ok(!/rebase/i.test(docs.title));
  assert.ok(!/rebase/i.test(docs.explanation));
  assert.ok(!docs.steps.some((step) => /git fetch|git rebase|--force-with-lease/i.test(step)));
  assert.ok(docs.terms.some((term) => term.id === 'docs'));
  assert.ok(result.items.some((item) => item.constraint && /rebase/i.test(item.title)));
});

test('optional if-possible phrasing is not treated as a hypothetical condition', () => {
  const result = analyzeFeedback('Update the README if possible.');
  assert.equal(result.items.length, 1);
  const item = result.items[0];

  assert.equal(item.priority, 'low');
  assert.ok(!/conditional|hypothetical/i.test(item.explanation));
  assert.ok(!item.steps.some((step) => /Check the condition first/i.test(step)));
});

test('summary highlights must-fix items and themes', () => {
  const result = analyzeFeedback(GIT_SAMPLE);
  assert.equal(result.summary.total, 4);
  assert.equal(result.summary.priorities.high, 2);
  assert.match(result.summary.plainSummary, /4 requests/i);
  assert.match(result.summary.plainSummary, /must-fix/i);
  assert.match(result.summary.plainSummary, /Start with/i);
});

test('optional suggestions are low priority and code comments stay separate from docs', () => {
  const result = analyzeFeedback(
    'You might consider renaming this variable for readability, but it is not required.\nAdding more comments would be nice to have.',
  );
  assert.equal(result.items.length, 2);

  const [rename, comments] = result.items;
  assert.equal(rename.category, 'code');
  assert.equal(rename.priority, 'low');
  assert.match(rename.title, /^Rename/i);

  assert.equal(comments.category, 'code');
  assert.equal(comments.priority, 'low');
  assert.match(comments.title, /code comments/i);
  assert.match(comments.explanation, /source code|inline/i);
  assert.ok(!/README|documentation|docs page/i.test(comments.explanation));
  assert.ok(comments.steps.some((step) => /source file|inline comments/i.test(step)));
  assert.ok(!comments.steps.some((step) => /README|Markdown|docstring|docs page/i.test(step)));
  assert.ok(comments.terms.some((term) => term.id === 'code-comment'));
  assert.ok(!comments.terms.some((term) => term.id === 'docs'));
});

test('polite requests stay requests while informational questions get question-only guidance', () => {
  const result = analyzeFeedback(
    'Could you add error handling for the API request?\nShould we add a unit test for the empty-input edge case?\nWould it be possible to rename `data` to `userData`?\nWhy is this function making a database query inside the loop?',
  );
  assert.equal(result.items.length, 4);
  assert.deepEqual(
    result.items.map((item) => item.category),
    ['code', 'testing', 'code', 'question'],
  );

  const [handling, test, rename, question] = result.items;
  assert.equal(handling.priority, 'medium');
  assert.match(handling.title, /error handling/i);
  assert.match(test.title, /test/i);
  assert.ok(test.steps.some((step) => /npm test|pytest/i.test(step)));
  assert.match(rename.title, /^Rename `data` to `userData`/i);

  assert.equal(question.priority, 'medium');
  assert.match(question.title, /^Why is this function/i);
  assert.match(question.explanation, /asking a question/i);
  assert.equal(question.steps.length, 2);
  assert.ok(!question.steps.some((step) => /one query or batch|fetch all|reuse them inside the loop/i.test(step)));
  assert.ok(!/one request per item|batched/i.test(question.explanation));
});

test('paraphrased modality keeps mandatory work urgent without upgrading optional suggestions', () => {
  const result = analyzeFeedback(
    "It isn't required, but adding tests would be nice to have.\nFix the crash before merging.\nThis is not optional; update the README.",
  );
  assert.equal(result.items.length, 3);
  assert.deepEqual(
    result.items.map((item) => item.priority),
    ['low', 'high', 'high'],
  );

  assert.equal(result.items[0].category, 'testing');
  assert.match(result.items[1].title, /crash/i);
  assert.equal(result.items[2].category, 'docs');
  assert.match(result.items[2].title, /documentation|README/i);
});

test('repeated requests for the same change consolidate into one actionable item', () => {
  const result = analyzeFeedback(
    'Please add a unit test for the empty-input edge case.\nCould you write a unit test for the empty input edge case?\nUpdate the README to document the new flag.\nPlease update the README to document the new flag.',
  );
  assert.equal(result.items.length, 2);
  assert.deepEqual(
    result.items.map((item) => item.category),
    ['testing', 'docs'],
  );

  const [tests, docs] = result.items;
  assert.match(tests.title, /unit test/i);
  assert.match(tests.explanation, /repeated|combined/i);
  assert.equal(tests.steps.length, 4);
  assert.match(docs.title, /README/i);
  assert.match(docs.explanation, /repeated|combined/i);
  assert.equal(result.summary.total, 2);
});

test('paraphrased duplicates merge while stronger wording raises the consolidated priority', () => {
  const result = analyzeFeedback(
    'Please add a unit test for the empty-input edge case.\nAlso add a unit test for the empty-input edge case, this is not optional.\nFix the crash before merging.\nFix the crash.',
  );
  assert.equal(result.items.length, 2);

  const [tests, crash] = result.items;
  assert.equal(tests.category, 'testing');
  assert.equal(tests.priority, 'high');
  assert.match(tests.explanation, /repeated|combined/i);
  assert.equal(crash.category, 'code');
  assert.equal(crash.priority, 'high');
  assert.match(crash.explanation, /repeated|combined/i);
});

test('similar but genuinely distinct requests are kept separate', () => {
  const result = analyzeFeedback(
    'Add a unit test for the empty-input edge case.\nAdd an integration test for the empty-input edge case.\nAdd a unit test for the negative-input edge case.\nUpdate the README installation section.\nUpdate the README API section.\nUpdate the CHANGELOG for the release.',
  );
  assert.equal(result.items.length, 6);
  assert.deepEqual(
    result.items.map((item) => item.category),
    ['testing', 'testing', 'testing', 'docs', 'docs', 'docs'],
  );
  result.items.forEach((item) => {
    assert.ok(!/repeated|combined/i.test(item.explanation));
  });
});

test('mixed recognized and generic requests keep every explicit action actionable', () => {
  const result = analyzeFeedback(
    'The feature looks good overall. Please add error handling for failed API requests and avoid hardcoding the API timeout. Adding more inline comments is optional. Do not squash the commits because we need to preserve the contribution history.',
  );
  assert.equal(result.items.length, 4);
  assert.deepEqual(
    result.items.map((item) => item.category),
    ['code', 'code', 'code', 'git'],
  );
  assert.deepEqual(
    result.items.map((item) => item.priority),
    ['medium', 'medium', 'low', 'medium'],
  );

  const [handling, timeout, comments, history] = result.items;
  assert.match(handling.title, /error handling/i);
  assert.match(handling.original, /error handling/i);
  assert.ok(handling.steps.some((step) => /Make the requested change|requested change/i.test(step)));

  assert.match(timeout.title, /hardcod|named constants/i);
  assert.ok(timeout.terms.some((term) => term.id === 'hardcoded-values'));
  assert.ok(timeout.steps.some((step) => /named constant/i.test(step)));

  assert.match(comments.title, /code comments/i);
  assert.equal(history.constraint, true);
  assert.match(history.title, /^Do not squash/i);
});

test('paraphrased coordinated requests split without losing the request tone', () => {
  const result = analyzeFeedback(
    'Could you add logging for failed uploads and remove the unused import from `src/app.js`?\nWe need to add input validation for the request payload and also update the README.',
  );
  assert.equal(result.items.length, 4);
  assert.deepEqual(
    result.items.map((item) => item.category),
    ['code', 'code', 'code', 'docs'],
  );

  const [logging, unusedImport, validation, docs] = result.items;
  assert.match(logging.title, /^Add logging for failed uploads/i);
  assert.ok(!/asking a question/i.test(logging.explanation));
  assert.match(unusedImport.title, /unused import/i);
  assert.ok(unusedImport.terms.some((term) => term.id === 'unused-import'));
  assert.match(validation.title, /input validation/i);
  assert.match(docs.title, /^Update the README/i);
  result.items.forEach((item) => {
    assert.notEqual(item.category, 'question');
  });
});

test('shared-object and cumulative action sequences remain one item', () => {
  const result = analyzeFeedback(
    'Please remove and replace the deprecated helper before merging.\nPlease rebase and squash your commits.',
  );
  assert.equal(result.items.length, 2);

  const [sharedObject, cumulative] = result.items;
  assert.match(sharedObject.title, /^Remove and replace the deprecated helper/i);
  assert.equal(sharedObject.priority, 'high');

  assert.match(cumulative.title, /^Rebase and squash your commits/i);
  assert.equal(cumulative.category, 'git');
  assert.ok(cumulative.terms.some((term) => term.id === 'rebase'));
  assert.ok(cumulative.terms.some((term) => term.id === 'squash'));
  assert.ok(cumulative.steps.some((step) => step.includes('git rebase -i HEAD~3')));
});
