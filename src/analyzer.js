const CATEGORY_LABELS = {
  git: 'Git workflow',
  ci: 'Checks & CI',
  testing: 'Tests',
  style: 'Code style',
  docs: 'Documentation',
  process: 'PR process',
  question: 'Question',
  code: 'Code change',
  general: 'General',
};

const PRIORITY_LABELS = {
  high: 'Must fix',
  medium: 'Should do',
  low: 'Nice to have',
};

const CATEGORY_THEMES = {
  git: 'Git workflow',
  ci: 'CI checks',
  testing: 'tests',
  style: 'code style',
  docs: 'documentation',
  process: 'PR housekeeping',
  question: 'reviewer questions',
  code: 'code changes',
  general: 'general feedback',
};

export const GLOSSARY = [
  {
    id: 'pr',
    term: 'PR / pull request',
    match: /\b(?:PRs?|pull requests?)\b/i,
    meaning:
      'A request to merge your branch into the project. It is where reviewers read your changes and leave comments.',
    howTo:
      'Open the "Pull requests" tab on GitHub or GitLab to see comments, checks, and the merge button.',
  },
  {
    id: 'commit',
    term: 'commit',
    match: /\bcommits?\b/i,
    meaning:
      'A saved snapshot of your changes with a short message, like a checkpoint in your work.',
    howTo:
      'Use `git status` to see changed files, then `git add <file>` and `git commit -m "your message"`.',
  },
  {
    id: 'commit-message',
    term: 'commit message',
    match: /\bcommit messages?\b/i,
    meaning:
      'The short description attached to a commit. Good messages say what changed and why, e.g. `fix: handle empty input`.',
    howTo:
      'See your latest message with `git log -1`. Fix it with `git commit --amend` and write a clear, conventional message.',
  },
  {
    id: 'conventional-commits',
    term: 'Conventional Commits',
    match: /\bconventional commits?\b/i,
    meaning:
      'A naming format for commit messages and PR titles like `feat: add export button` or `fix: correct typo`.',
    howTo:
      'Start the title with the type (`feat`, `fix`, `docs`, `refactor`, `test`, `chore`), then a colon and a short summary.',
  },
  {
    id: 'branch',
    term: 'branch',
    match: /\bbranch(?:es)?\b/i,
    meaning:
      'A separate line of work, so your changes do not touch the main project until they are reviewed.',
    howTo:
      'Check where you are with `git branch --show-current`. Create a new one with `git switch -c my-fix`.',
  },
  {
    id: 'rebase',
    term: 'rebase',
    match: /\brebas(?:e|es|ed|ing)\b/i,
    meaning:
      'Move your commits so they sit on top of the newest version of the main branch, as if you wrote them today.',
    howTo:
      'Fetch the latest code, then run `git rebase upstream/main` on your branch. Resolve any conflicts and push with `git push --force-with-lease`.',
  },
  {
    id: 'merge-conflict',
    term: 'merge conflict',
    match: /\bmerge[- ]?conflicts?\b|\bconflicts?\b/i,
    meaning:
      'Git found two different edits to the same lines and needs you to choose which version to keep.',
    howTo:
      'Open the file, look for markers like `<<<<<<<`, `=======`, `>>>>>>>`, keep the correct lines, delete the markers, then `git add <file>` and continue.',
  },
  {
    id: 'squash',
    term: 'squash',
    match: /\bsquash(?:ed|es|ing)?\b/i,
    meaning:
      'Combine several small commits into one tidy commit, so the project history is easier to read.',
    howTo:
      'Run `git rebase -i HEAD~3` (replace 3 with your commit count), change `pick` to `squash` on the extra commits, save, then `git push --force-with-lease`.',
  },
  {
    id: 'force-push',
    term: 'force-push',
    match: /\bforce[- ]?push(?:ed|es|ing)?\b|\bforce[- ]?with[- ]?lease\b/i,
    meaning:
      'Replace the branch history on GitHub after you rewrite commits. `--force-with-lease` is the safer version because it stops if someone else pushed first.',
    howTo: 'Run `git push --force-with-lease` instead of `git push --force`.',
  },
  {
    id: 'push',
    term: 'push',
    match: /\bpush(?:ed|es|ing)?\b/i,
    meaning: 'Send your local commits to GitHub or GitLab so the reviewer can see them.',
    howTo: 'Run `git push` (or `git push -u origin <branch>` the first time).',
  },
  {
    id: 'fetch-pull',
    term: 'fetch / pull',
    match: /\b(?:fetch(?:ed|es|ing)?|pull(?!\s+requests?)(?:ed|s|ing)?)\b/i,
    meaning:
      'Download new changes from the remote repository. `fetch` downloads them; `pull` downloads and merges them.',
    howTo: 'Run `git fetch upstream` to update your view of the main project.',
  },
  {
    id: 'upstream',
    term: 'upstream',
    match: /\bupstream\b/i,
    meaning:
      'The original project repository you forked from. Contributors usually call it `upstream` and their own copy `origin`.',
    howTo:
      'Check your remotes with `git remote -v`. Add the original repo with `git remote add upstream <url>` if it is missing.',
  },
  {
    id: 'fork',
    term: 'fork',
    match: /\bfork(?:ed|s|ing)?\b/i,
    meaning:
      'Your own copy of someone else\'s repository where you can make changes before proposing them back.',
    howTo: 'Use the "Fork" button on GitHub, then clone your fork and add the original repo as `upstream`.',
  },
  {
    id: 'remote',
    term: 'remote',
    match: /\bremotes?\b/i,
    meaning:
      'A saved nickname for a repository hosted online, such as `origin` (your fork) or `upstream` (the main project).',
    howTo: 'List them with `git remote -v`.',
  },
  {
    id: 'cherry-pick',
    term: 'cherry-pick',
    match: /\bcherry[- ]?picks?(?:ed|ing)?\b/i,
    meaning: 'Copy one specific commit from another branch onto your current branch.',
    howTo: 'Run `git cherry-pick <commit-hash>`; resolve conflicts if any appear.',
  },
  {
    id: 'stash',
    term: 'stash',
    match: /\bstash(?:ed|es|ing)?\b/i,
    meaning: 'Temporarily set aside uncommitted changes so you can switch branches or pull safely.',
    howTo: 'Save with `git stash push -m "work in progress"` and restore with `git stash pop`.',
  },
  {
    id: 'amend',
    term: 'amend',
    match: /\bamend(?:ed|ing|s)?\b/i,
    meaning: 'Edit your most recent commit — its message or the files inside it — instead of making a new one.',
    howTo: 'Run `git add <file>` if needed, then `git commit --amend`, then `git push --force-with-lease`.',
  },
  {
    id: 'revert',
    term: 'revert',
    match: /\brevert(?:ed|s|ing)?\b/i,
    meaning: 'Undo a commit safely by creating a new commit that does the opposite. It does not rewrite history.',
    howTo: 'Find the hash with `git log --oneline`, then run `git revert <hash>`.',
  },
  {
    id: 'reset',
    term: 'reset',
    match: /\bgit reset\b|\breset(?:ting)?\b/i,
    meaning: 'Move your branch pointer back to an earlier commit. It can discard work, so use it carefully.',
    howTo: 'Prefer `git reset --soft <commit>` to keep your changes. Avoid `--hard` unless you are sure.',
  },
  {
    id: 'draft',
    term: 'draft PR / WIP',
    match: /\bdraft (?:PR|pull request)\b|\bWIP\b|\bwork in progress\b|\bmark .* ready\b/i,
    meaning:
      'A pull request marked as work-in-progress. It can be reviewed informally but is not ready to merge yet.',
    howTo: 'Click "Ready for review" on the PR page when you want a full review.',
  },
  {
    id: 'ci',
    term: 'CI / checks',
    match:
      /\bCI\b|\b(?:status|automated|failing|failed|required|passing) checks?\b|\bchecks? (?:are |is )?(?:failing|failed|passing|pending)\b|\bpipeline\b|\bGitHub Actions\b|\bworkflow\b/i,
    meaning:
      'Automated jobs that run on every push — tests, linting, build steps — and report pass or fail next to your PR.',
    howTo:
      'On your PR page, click "Checks" or "Details" on the failed job, read the first real error, fix it locally, and push.',
  },
  {
    id: 'lint',
    term: 'lint / linter',
    match: /\blint(?:er|ing|s)?\b|\bESLint\b|\bRuff\b|\bFlake8\b|\bpylint\b|\bclippy\b/i,
    meaning: 'A tool that automatically checks your code for style problems and likely mistakes.',
    howTo: 'Run the project\'s lint command (check `package.json`, `Makefile`, or `CONTRIBUTING.md`), then fix what it reports.',
  },
  {
    id: 'formatting',
    term: 'formatting',
    match: /\bformat(?:ter|ting|ted)?\b|\bPrettier\b|\bblack\b|\bgofmt\b|\bcode style\b/i,
    meaning: 'How code is laid out (spacing, quotes, line length) so every file looks consistent.',
    howTo: 'Run the formatter, such as `npx prettier --write .` or `ruff format .`, then commit the result.',
  },
  {
    id: 'tests',
    term: 'tests',
    match:
      /\b(?:unit|integration|regression|automated|failing)?\s?tests?\b|\btesting\b|\btest suite\b|\bcoverage\b|\bedge cases?\b|\bregressions?\b|\bpytest\b|\bjest\b|\bvitest\b/i,
    meaning:
      'Automated checks that prove your code works. A unit test checks one small piece; an integration test checks pieces working together.',
    howTo: 'Find the test folder near your code, add or update a test, and run the project\'s test command (often `npm test` or `pytest`).',
  },
  {
    id: 'edge-case',
    term: 'edge case',
    match: /\bedge cases?\b/i,
    meaning: 'An unusual input or situation that is easy to forget, such as empty values or very large numbers.',
    howTo: 'Think of the boundary inputs for your code and add a test for each one.',
  },
  {
    id: 'coverage',
    term: 'test coverage',
    match: /\btest coverage\b|\bcoverage\b/i,
    meaning: 'The share of your code that automated tests actually run through. Higher coverage means fewer untested paths.',
    howTo: 'Run tests with coverage enabled, find uncovered lines, and add tests for the important ones.',
  },
  {
    id: 'regression',
    term: 'regression',
    match: /\bregressions?\b/i,
    meaning: 'A bug that reappears after it was fixed, or a new change accidentally breaking old behavior.',
    howTo: 'Add a test that reproduces the old problem so it can never silently return.',
  },
  {
    id: 'docstring',
    term: 'docstring',
    match: /\bdocstrings?\b/i,
    meaning: 'A short description written right inside a function or class explaining what it does and what its inputs mean.',
    howTo: 'Add a comment block under the function definition describing purpose, arguments, and return value.',
  },
  {
    id: 'code-comment',
    term: 'code comment',
    match:
      /\b(?:code|inline|source|line)\s+comments?\b|\bcomments?\s+(?:in|inside|on|for)\b[^.!?]{0,30}\b(?:code|function|method|class|variable|line|logic|implementation)\b|\b(?:add|adding|write|writing|include|including|need|needs|missing|more|some)\s+(?:more\s+|some\s+|a few\s+)?comments?\b/i,
    meaning: 'A short note written directly in the source file beside the code, explaining what a piece of logic does or why it is written that way.',
    howTo: 'Add a brief comment next to the relevant function, branch, or line, and keep it in sync when the code changes.',
  },
  {
    id: 'docs',
    term: 'README / docs',
    match: /\bREADME(?:\.md)?\b|\bdocs?\b|\bdocumentation\b/i,
    meaning: 'The written guides that explain how to install and use the project.',
    howTo: 'Open the README or docs page mentioned, update the outdated part, and preview it to check formatting.',
  },
  {
    id: 'changelog',
    term: 'changelog',
    match: /\bchange ?log\b/i,
    meaning: 'A file listing notable changes in each release, usually in a `CHANGELOG.md` file.',
    howTo: 'Add a one-line bullet under the upcoming or "Unreleased" section describing your change.',
  },
  {
    id: 'refactor',
    term: 'refactor',
    match: /\brefactor(?:ed|ing|s)?\b/i,
    meaning: 'Reorganise code to make it clearer without changing what it does.',
    howTo: 'Make small, safe changes and run the tests after each one to prove behavior stayed the same.',
  },
  {
    id: 'dead-code',
    term: 'dead code',
    match: /\bdead code\b|\bunused (?:code|variables?|functions?|parameters?)\b/i,
    meaning: 'Code that is never used or reached. It makes the project harder to understand.',
    howTo: 'Delete the unused code, then run tests and lint to make sure nothing breaks.',
  },
  {
    id: 'naming',
    term: 'naming convention',
    match: /\bsnake_case\b|\bcamelCase\b|\bPascalCase\b|\bkebab-case\b|\bnaming convention\b/i,
    meaning: 'The agreed style for names, like `snake_case` in Python or `camelCase` in JavaScript.',
    howTo: 'Rename the item to match the surrounding code, and update every place it is used.',
  },
  {
    id: 'dependency',
    term: 'dependency',
    match: /\bdependenc(?:y|ies)\b|\blockfile\b|\bpackage-lock\b|\brequirements\.txt\b/i,
    meaning: 'An outside package your project needs. The lockfile records the exact versions that were installed.',
    howTo: 'Install with the project\'s package manager and commit the updated lockfile if dependencies changed.',
  },
  {
    id: 'dco',
    term: 'DCO / sign-off',
    match: /\bDCO\b|\bsign[- ]?off(?:ed)?\b|\bSigned-off-by\b/i,
    meaning:
      'A line added to each commit saying you wrote the code and may share it. Many open-source projects require it.',
    howTo: 'Run `git commit --amend --signoff --no-edit` for the last commit (or `git rebase --signoff` for several), then `git push --force-with-lease`.',
  },
  {
    id: 'cla',
    term: 'CLA',
    match: /\bCLA\b|\bContributor License Agreement\b/i,
    meaning: 'A one-time form some projects ask contributors to sign before accepting their code.',
    howTo: 'Open the link in the PR check or contributing guide, sign in, and submit the form.',
  },
  {
    id: 'nit',
    term: 'nit',
    match: /\bnit\b|\bnitpick\b/i,
    meaning: 'A tiny, optional suggestion. It is nice to fix, but it will not block your PR.',
    howTo: 'Fix it if it is quick; otherwise reply politely and the reviewer can decide.',
  },
  {
    id: 'lgtm',
    term: 'LGTM',
    match: /\bLGTM\b|\blooks good to me\b/i,
    meaning: '"Looks good to me" — the reviewer approves the change.',
    howTo: 'If there are no other requests, wait for the merge or say thank you.',
  },
  {
    id: 'ptal',
    term: 'PTAL',
    match: /\bPTAL\b/i,
    meaning: '"Please take another look" — the reviewer wants you to re-check the updated PR.',
    howTo: 'Looks at the new comments and changes on the PR page.',
  },
  {
    id: 'bikeshed',
    term: 'bikeshedding',
    match: /\bbikeshed(?:ding)?\b/i,
    meaning: 'Spending too much time debating small details. Usually a gentle nudge to keep things simple.',
    howTo: 'Keep the change minimal and follow the project\'s existing style.',
  },
  {
    id: 'semver',
    term: 'semver / version bump',
    match: /\bsemver\b|\bsemantic versioning\b|\bversion bump\b/i,
    meaning:
      'A versioning scheme like `1.4.2`. A patch fixes bugs, a minor version adds features, and a major version breaks compatibility.',
    howTo: 'Update the version number in the project\'s manifest and note it in the changelog if asked.',
  },
  {
    id: 'type-hints',
    term: 'type hints',
    match: /\btype hints?\b|\btype annotations?\b|\btyping\b/i,
    meaning: 'Labels that say what type of value a function expects and returns, such as `str` or `int`.',
    howTo: 'Add annotations to the function signature, e.g. `def greet(name: str) -> str:`.',
  },
  {
    id: 'typo',
    term: 'typo',
    match: /\btypos?\b|\bmisspell(?:ed|ing|s)?\b|\bspelling (?:error|mistake)\b/i,
    meaning: 'A small spelling or writing mistake in text, a comment, or a name.',
    howTo: 'Find the word the reviewer mentioned, replace it with the correct spelling, and check the rest of the file for the same mistake.',
  },
  {
    id: 'race-condition',
    term: 'race condition',
    match:
      /\b(?:data )?races?(?:\s+conditions?)?\b|\bthread[- ]?unsafe\b|\b(?:not|non[- ]?)atomic\b|\b(?:without (?:a )?lock(?:ing)?|no locking)\b|\bconcurren(?:t|cy) (?:access|mutation|writes?)\b/i,
    meaning: 'A bug where two actions run at the same time and change the same data, so the result depends on which one finishes first.',
    howTo: 'Protect the shared data with the project\'s locking or atomic mechanism, or run the operations one at a time.',
  },
  {
    id: 'thread-safety',
    term: 'thread-safe / locking',
    match: /\bthread[- ]?safe(?:ty)?\b|\b(?:mutex|semaphore|atomic(?:ally)?)\b/i,
    meaning: 'Code is thread-safe when several tasks can use it at the same time without corrupting shared data. Locks and atomic operations help enforce that.',
    howTo: 'Use the project\'s lock or atomic API around the shared update, or keep the shared state inside one task.',
  },
  {
    id: 'deadlock',
    term: 'deadlock',
    match: /\bdeadlocks?\b|\blivelocks?\b/i,
    meaning: 'A situation where two or more tasks wait for each other forever, so none can continue.',
    howTo: 'Make every task acquire shared resources in the same order, or add timeouts so a task can give up and retry.',
  },
  {
    id: 'memory-leak',
    term: 'memory leak',
    match: /\bmemory leaks?\b|\bleak(?:s|ed|ing)? (?:memory|listeners?|handles?|resources?|references?)\b/i,
    meaning: 'Memory that is no longer needed but is never released, so the program keeps using more as it runs.',
    howTo: 'Find what still holds a reference (listeners, timers, subscriptions, caches) and remove or clean it up when done.',
  },
  {
    id: 'idempotent',
    term: 'idempotent',
    match: /\bidempoten(?:t|cy)\b|\bnon[- ]?idempotent\b/i,
    meaning: 'An operation is idempotent if running it again has the same effect as running it once, so retries are safe.',
    howTo: 'Add a guard such as a unique key, flag, or upsert so a repeated request does not apply the change twice.',
  },
  {
    id: 'closure',
    term: 'closure',
    match: /\bclosures?\b|\bcaptur(?:e|es|ed|ing) (?:the |a )?(?:loop )?variable\b/i,
    meaning: 'A function that keeps access to variables from the code where it was created, even after that code has finished.',
    howTo: 'Copy the value into a local variable inside the loop or pass it as a parameter so each function keeps the right value.',
  },
  {
    id: 'off-by-one',
    term: 'off-by-one error',
    match: /\boff[- ]by[- ]one\b/i,
    meaning: 'A boundary mistake where a loop or slice includes one item too many or stops one item too early.',
    howTo: 'Check whether the end of the range should be included or excluded, and test the first, last, and empty cases.',
  },
  {
    id: 'null-safety',
    term: 'null / undefined',
    match: /\bnull(?:ish)?\b|\bundefined\b|\bnull[- ]?safe(?:ty)?\b/i,
    meaning: 'A value is missing or empty. Trying to use it can crash the program unless the code checks for it first.',
    howTo: 'Return early, use a default value, or guard the access before using the value.',
  },
  {
    id: 'unhandled-rejection',
    term: 'unhandled rejection',
    match:
      /\bunhandled (?:promise )?rejections?\b|\bunhandled\b[^.!?]{0,40}\brejections?\b|\b(?:promise )?rejections? (?:is|are|was|were) (?:left )?unhandled\b|\buncaught (?:exception|error|promise)\b|\bunhandled (?:exception|error)\b/i,
    meaning: 'An asynchronous operation failed, but no code caught the error, so the failure may be hidden or crash the program.',
    howTo: 'Wrap the async call in `try/catch` or attach a `.catch(...)` handler that logs or reports the problem.',
  },
  {
    id: 'n-plus-one',
    term: 'N+1 query',
    match:
      /\bN\s*\+\s*1\b|\bquer(?:y|ies|ying)\b[^.!?]{0,70}\b(?:loop|iterations?|each item|per item|row by row)\b|\b(?:loop|iterations?|each item|per item|row by row)\b[^.!?]{0,70}\bquer(?:y|ies|ying)\b/i,
    meaning: 'A performance problem where code makes one database or API request per item in a list instead of one request for the whole list.',
    howTo: 'Fetch all the needed items in one query or batch, then look them up in memory while looping.',
  },
  {
    id: 'flaky-test',
    term: 'flaky test',
    match: /\bflaky\b|\bintermittent(?:ly)? failing\b/i,
    meaning: 'A test that passes sometimes and fails other times without code changes, often because of timing, order, or shared state.',
    howTo: 'Remove dependence on time, network, random order, or shared data; make the test create its own setup and run it repeatedly.',
  },
  {
    id: 'side-effect',
    term: 'side effect',
    match: /\bside[- ]effects?\b|\bmutat(?:e|es|ed|ing|ion)\b/i,
    meaning: 'A change a function makes outside its return value, such as editing an argument, global state, a file, or a network service.',
    howTo: 'Keep changes local where possible, or make the side effect explicit in the function name and tests.',
  },
  {
    id: 'unused-import',
    term: 'unused import',
    match: /\bunused imports?\b|\bunused (?:import )?statements?\b/i,
    meaning: 'An import that brings another file or package into the code even though nothing in that file uses it anymore.',
    howTo: 'Delete the unused import line, then run the tests or linter to confirm nothing still needs it.',
  },
  {
    id: 'hardcoded-values',
    term: 'hardcoded value',
    match:
      /\bhard[- ]?cod(?:e|ed|ing)\b[^.!?]{0,30}\b(?:values?|strings?|numbers?|urls?|paths?|credentials?|secrets?|names?)\b|\bhard[- ]?cod(?:e|ed|ing)\b|\bmagic (?:numbers?|values?|strings?)\b/i,
    meaning: 'A value written directly into the code instead of being stored in one clearly named place.',
    howTo: 'Move the value into a named constant or configuration entry and use that name everywhere the value is needed.',
  },
  {
    id: 'named-constants',
    term: 'named constant',
    match: /\bnamed constants?\b|\bextract(?:ed|ing)?\b[^.!?]{0,40}\bconstants?\b/i,
    meaning: 'A variable with a clear name that stores a fixed value, such as `MAX_RETRIES = 3`, so the purpose is obvious and the value is easy to change.',
    howTo: 'Create a descriptive constant near the top of the file or in the project constants file, then replace the repeated value with its name.',
  },
  {
    id: 'input-validation',
    term: 'input validation',
    match:
      /\binput validation\b|\bvalidation\b|\bvalidate (?:the |all |every )?(?:user )?(?:input|inputs|data|request|requests|payload|parameters?|arguments?|form|fields?|values?)\b|\bsaniti[sz]e (?:the )?(?:input|inputs|data|user input)\b/i,
    meaning: 'Checking data that comes from outside the program before using it, so missing, malformed, or out-of-range values are rejected safely.',
    howTo: 'Check required fields, types, ranges, and formats at the boundary, then return a clear error when the input is invalid.',
  },
  {
    id: 'business-logic',
    term: 'business logic / presentation layer',
    match:
      /\bbusiness (?:logic|rules?)\b|\bpresentation (?:layer|logic)\b|\bseparation of concerns\b|\bseparate (?:the )?(?:ui|view|presentation)\b/i,
    meaning: 'The rules that decide what the program should do, separate from the code that displays it or collects input.',
    howTo: 'Move calculations, rules, and state decisions into a separate function or module, then let the UI call it and display the result.',
  },
];

const DEFECT_GUIDE = [
  {
    id: 'typo',
    match: /\btypos?\b|\bmisspell(?:ed|ing|s)?\b|\bspelling (?:error|mistake)\b/i,
    severity: 'medium',
    title: 'Fix the typo',
    explanation:
      'A word or phrase is spelled or written incorrectly. The reviewer wants it corrected so the text reads clearly and looks professional.',
    steps: [
      'Open the file or text the reviewer mentioned and find the misspelled word.',
      'Replace it with the correct spelling the reviewer suggested, or check a dictionary or the project\'s existing wording.',
      'Save the change and preview the rendered text to confirm it reads correctly.',
    ],
  },
  {
    id: 'race-condition',
    match:
      /\brace conditions?\b|\bdata races?\b|\bthread[- ]?safe(?:ty)?\b|\bconcurren(?:t|cy) (?:access|mutation|writes?)\b/i,
    severity: 'high',
    title: 'Fix the race condition',
    explanation:
      'Two parts of the code can run at the same time and change the same data, so the result depends on timing. The reviewer wants the shared data protected or the steps ordered so only one change can happen at a time.',
    steps: [
      'Find the shared value or resource that two actions can change at the same time (the reviewer may name a variable, cache, file, or function).',
      'Protect that section with the project\'s locking or atomic mechanism, or run the operations one at a time so they cannot overlap.',
      'Add a test that starts both actions together (or simulates the timing) and confirm the result is always correct.',
    ],
  },
  {
    id: 'deadlock',
    match: /\bdeadlocks?\b|\blivelocks?\b/i,
    severity: 'high',
    title: 'Fix the deadlock',
    explanation:
      'Two tasks can end up waiting for each other forever, so neither can finish. The reviewer wants the waiting order changed or a timeout added so this cannot happen.',
    steps: [
      'List the locks or resources each task takes and the order it takes them in.',
      'Make every task take them in the same order, or add a timeout so a task can give up instead of waiting forever.',
      'Add a test or stress scenario that runs both tasks together and confirms they both finish.',
    ],
  },
  {
    id: 'memory-leak',
    match: /\bmemory leaks?\b|\bleak(?:s|ed|ing)? (?:memory|listeners?|handles?|resources?|references?)\b/i,
    severity: 'high',
    title: 'Fix the memory leak',
    explanation:
      'Some memory is never released, so the program keeps using more and more as it runs. The reviewer wants whatever still holds that memory to be cleaned up.',
    steps: [
      'Find what keeps a reference alive (an event listener, timer, subscription, cache, or global array).',
      'Remove the reference or clean it up when it is no longer needed.',
      'Repeat the operation in a test or profiler and confirm memory stops growing.',
    ],
  },
  {
    id: 'idempotent',
    match: /\bidempoten(?:t|cy)\b|\bnon[- ]?idempotent\b/i,
    severity: 'medium',
    title: 'Make retries safe to repeat',
    explanation:
      'Running the same action twice can currently apply the change twice. The reviewer wants a repeat or retry to have the same effect as running it once.',
    steps: [
      'Decide what should happen if the same request or operation runs again.',
      'Add a guard (such as a unique key, flag, or upsert) so a retry does not apply the change twice.',
      'Add a test that runs the same input twice and expects only one effect.',
    ],
  },
  {
    id: 'closure',
    match: /\bclosures?\b|\bcaptur(?:e|es|ed|ing) (?:the |a )?(?:loop )?variable\b/i,
    severity: 'medium',
    title: 'Fix the captured value',
    explanation:
      'An inner function is using a value from the code around it, and it may see a different value than intended. The reviewer wants each function to keep the value that belongs to it.',
    steps: [
      'Find the inner function and the outer variable it uses.',
      'Copy the value into a local variable for each loop or call, or pass it in as a parameter.',
      'Add a test that runs the callback more than once or after the outer code has finished.',
    ],
  },
  {
    id: 'off-by-one',
    match: /\boff[- ]by[- ]one\b/i,
    severity: 'medium',
    title: 'Fix the loop boundary',
    explanation:
      'A loop or slice may stop one step too early or go one step too far. The reviewer wants the boundary corrected and checked with the first, last, and empty cases.',
    steps: [
      'Check the loop or slice boundary the reviewer mentioned and decide whether the end should be included or excluded.',
      'Adjust the comparison or offset by one, then test the first item, the last item, and an empty input.',
    ],
  },
  {
    id: 'null-safety',
    match: /\bnull(?:ish)?\b|\bundefined\b|\bnull[- ]?safe(?:ty)?\b/i,
    severity: 'medium',
    title: 'Guard against missing values',
    explanation:
      'A value can be missing at this point, which would make the code crash when it tries to use it. The reviewer wants a guard or default for that case.',
    steps: [
      'Find where the value can be missing before it is used.',
      'Return early, use a default, or guard the access so a missing value cannot crash the code.',
      'Add tests for null, undefined, and empty inputs.',
    ],
  },
  {
    id: 'unhandled-rejection',
    match:
      /\bunhandled (?:promise )?rejections?\b|\bunhandled\b[^.!?]{0,40}\brejections?\b|\b(?:promise )?rejections? (?:is|are|was|were) (?:left )?unhandled\b|\buncaught (?:exception|error|promise)\b|\bunhandled (?:exception|error)\b/i,
    severity: 'medium',
    title: 'Handle the async failure',
    explanation:
      'An asynchronous operation can fail without anyone catching the error, which may hide the problem or crash the program. The reviewer wants the failure handled and reported.',
    steps: [
      'Find the async call or promise the reviewer mentioned.',
      'Wrap it in `try/catch` or attach a `.catch(...)` handler that logs or reports a useful error.',
      'Add a test that makes the operation fail and confirms the error is handled.',
    ],
  },
  {
    id: 'n-plus-one',
    match:
      /\bN\s*\+\s*1\b|\bquer(?:y|ies|ying)\b[^.!?]{0,70}\b(?:loop|iterations?|each item|per item|row by row)\b|\b(?:loop|iterations?|each item|per item|row by row)\b[^.!?]{0,70}\bquer(?:y|ies|ying)\b/i,
    severity: 'medium',
    title: 'Fetch the related items in one go',
    explanation:
      'The code may make one request per item in a list instead of fetching everything in one go, which gets slow as the list grows. The reviewer wants those requests batched.',
    steps: [
      'Look for a loop or list render that triggers one database or API request per item.',
      'Fetch all the needed records in one query or batch, then reuse them inside the loop.',
      'Check the query log or test that the request count stays fixed as the list grows.',
    ],
  },
  {
    id: 'flaky-test',
    match: /\bflaky\b|\bintermittent(?:ly)? failing\b/i,
    severity: 'medium',
    title: 'Make the test repeatable',
    explanation:
      'A test passes some of the time and fails at other times, usually because it depends on timing, order, or shared state. The reviewer wants it made repeatable.',
    steps: [
      'Run the failing test several times and note whether it fails only some of the time.',
      'Remove dependence on time, random order, network access, or shared state; make the test set up its own data.',
      'Run it repeatedly to confirm it passes every time.',
    ],
  },
  {
    id: 'side-effect',
    match: /\bside[- ]effects?\b|\bmutat(?:e|es|ed|ing|ion)\b/i,
    severity: 'medium',
    title: 'Avoid changing shared input',
    explanation:
      'The code may change data outside what it returns, such as an argument or shared state. The reviewer wants the change kept local or made explicit.',
    steps: [
      'Find the argument or shared value that is being changed.',
      'Copy the value first or return a new result instead of editing the original.',
      'Add a test that checks the original input is unchanged.',
    ],
  },
];

const DEFECTS_BY_ID = Object.fromEntries(DEFECT_GUIDE.map((defect) => [defect.id, defect]));

const TOPIC_GUIDE = [
  {
    id: 'unused-import',
    match: /\bunused imports?\b|\bunused (?:import )?statements?\b/i,
    title: 'remove the unused import',
    explanation:
      'An import brings another file or package into this code, but nothing here uses it anymore. The reviewer wants it removed so the file is easier to read and does not load code it does not need.',
    steps: [
      'Open the file and find the import the reviewer mentioned.',
      'Check that no code in the file uses it, then delete the import line.',
      'Run the tests or linter to confirm nothing breaks and the unused-import warning is gone.',
    ],
  },
  {
    id: 'hardcoded-values',
    match:
      /\bhard[- ]?cod(?:e|ed|ing)\b[^.!?]{0,30}\b(?:values?|strings?|numbers?|urls?|paths?|credentials?|secrets?|names?)\b|\bhard[- ]?cod(?:e|ed|ing)\b|\bmagic (?:numbers?|values?|strings?)\b|\bnamed constants?\b|\bextract(?:ed|ing)?\b[^.!?]{0,40}\bconstants?\b/i,
    title: 'replace hardcoded values with named constants',
    explanation:
      'Some values are written directly into the code instead of being stored in clearly named constants. The reviewer wants those values moved into one named place so they are easier to read, reuse, and change safely.',
    steps: [
      'Find the hardcoded value the reviewer mentioned and every place it is used.',
      'Create a clearly named constant near the top of the file or in the project constants file, with a name that explains its purpose.',
      'Replace the hardcoded value everywhere it appears, then run the tests to confirm behavior is unchanged.',
    ],
  },
  {
    id: 'input-validation',
    match:
      /\binput validation\b|\bvalidation\b|\bvalidate (?:the |all |every )?(?:user )?(?:input|inputs|data|request|requests|payload|parameters?|arguments?|form|fields?|values?)\b|\bsaniti[sz]e (?:the )?(?:input|inputs|data|user input)\b/i,
    title: 'add input validation',
    explanation:
      'Data from users, requests, or files can be missing, the wrong type, or out of range. The reviewer wants the code to check it before using it, so bad input produces a clear error instead of a crash or bad data.',
    steps: [
      'Find where the input enters the program, such as a request handler, form handler, function argument, or file reader.',
      'Check required fields, types, ranges, and allowed formats before using the data, and reject invalid input with a clear message.',
      'Add tests for valid input plus missing, wrong-type, and boundary cases.',
    ],
  },
  {
    id: 'business-logic',
    match:
      /\bbusiness (?:logic|rules?)\b|\bpresentation (?:layer|logic)\b|\bseparation of concerns\b|\bseparate (?:the )?(?:ui|view|presentation)\b/i,
    title: 'separate logic from presentation',
    explanation:
      'The code that decides what to do (business logic) and the code that displays it (presentation layer) are mixed together. The reviewer wants the rules moved into their own function or module so the screen code only shows results and the logic can be tested without the UI.',
    steps: [
      'Identify the calculations, rules, or state decisions inside the UI or presentation code the reviewer mentioned.',
      'Move that business logic into a separate function, service, or module that does not depend on how the data is displayed.',
      'Have the presentation layer call the new function and display its result, then add a test for the logic without rendering the UI.',
    ],
  },
  {
    id: 'code-comment',
    match:
      /\b(?:code|inline|source|line)\s+comments?\b|\bcomments?\s+(?:in|inside|on|for)\b[^.!?]{0,30}\b(?:code|function|method|class|variable|line|logic|implementation)\b|\b(?:add|adding|write|writing|include|including|need|needs|missing|more|some)\s+(?:more\s+|some\s+|a few\s+)?comments?\b/i,
    title: 'add or update code comments',
    explanation:
      'The reviewer wants short comments in the source code so the next reader can understand what this part does and why. Add them beside the relevant logic in the code file.',
    steps: [
      'Open the code file and find the function, branch, or line the reviewer wants clarified.',
      'Add short inline comments beside the relevant logic that explain why it works this way, and update any existing comment that is now out of date.',
      'Run the tests or linter, then check that each comment still matches the code around it.',
    ],
  },
];

const TOPICS_BY_ID = Object.fromEntries(TOPIC_GUIDE.map((topic) => [topic.id, topic]));

const SUPPRESS_TERMS = {
  push: ['force-push'],
  commit: ['commit-message', 'squash', 'conventional-commits'],
  docs: ['docstring', 'changelog'],
  lint: ['formatting'],
  branch: ['rebase'],
};

const REQUEST_RE =
  /\b(please|pls|kindly|could you|can you|would you|will you|need to|needs to|must|should|make sure|ensure|consider|let['’]?s|i(?:['’]d| would)? (?:suggest|recommend|prefer)|we (?:prefer|require|need|would like)|required|not optional|request(?:ed|ing)? changes?|nit|todo|fixme|don['’]?t|avoid|would be (?:great|nice|better|helpful)|it would be (?:great|nice|good|better)|would it be possible to|is it possible to|(?:could|can|would|should|might) we|would you mind|do you mind|any chance)\b/i;

const REQUEST_QUESTION_RE =
  /^(?:(?:could|can|would|will|should|might)\s+(?:you|we)\b|(?:do|did)\s+you\s+(?:think\s+(?:we|i)\s+(?:should|could|need to|have to)|(?:want|need)\s+(?:me|us)\s+to)\b|would it be possible to\b|is it possible to\b|would you mind\b|do you mind\b|any chance\b)/i;

const EXPLANATION_QUESTION_RE =
  /^(?:(?:(?:could|can|would|will)\s+you\s+)?(?:please\s+)?(?:explain|clarify|describe|walk me through|help me understand)\b|(?:why|how|what|where|when|which|who)\b)/i;

const IMPERATIVE_RE =
  /^(?:also[,\s]+|and[,\s]+|then[,\s]+|finally[,\s]+)?(add|remove|delete|rename|replace|update|change|fix|move|use|run|rebase|squash|revert|amend|split|separate|extract|simplify|reduce|increase|document|explain|clarify|link|reference|reformat|format|clean|refactor|write|include|exclude|mark|check|verify|resolve|push|pull|fetch|merge|tag|bump|handle|answer|reply|address|apply|follow|ensure|make|avoid|consider|try|drop|keep|cover|rephrase|reword|shorten|expand|correct|adjust|test|validate|introduce|investigate|commit|stage|unstage)\b/i;

const OPTIONAL_CONDITION_RE =
  /^(?:(?:if|when)\s+(?:possible|needed|necessary|appropriate|you\b[^,;]*\b(?:can|could|have time|get a chance|want|would like)|you['’]?d like|you\s+are\s+able))\b/i;

const OPTIONAL_CONDITION_TAIL_RE =
  /^(?:possible|needed|necessary|appropriate|you\s+(?:can|could|want|would like)|you['’]?d like|you\s+are\s+able)\b/i;

const REVISION_START_RE =
  /^(actually|wait|hold on|sorry|correction|on second thought|instead|rather|for now)\b/i;

const PROBLEM_RE =
  /\b(fail(?:s|ed|ing)?|error|bug|broken|conflicts?|missing|wrong|incorrect|outdated|stale|typo|vulnerab\w*|leak\w*|crash\w*|doesn['’]?t work|won['’]?t|not working|confusing|unclear|hard to (?:read|understand|follow)|doesn['’]?t match|out of date|deprecated|unexpected|behind|typeerror|referenceerror|syntaxerror|stack trace|cannot (?:read|find|resolve|load|open|access|reproduce|import|compile|build|parse|connect)|throws? (?:an? )?(?:error|exception))\b/i;

const EXPLICIT_ACTION_RE =
  /\b(?:rename|remove|delete|rebase|squash|amend|cherry[- ]?pick|force[- ]?push|force[- ]with[- ]lease|dco|sign[- ]?off|cla)\b|\b(?:update|fix|add|write|remove|delete|change|reword|shorten|expand)\s+(?:the\s+|a\s+|an\s+|this\s+|your\s+)?(?:readme|docs?|documentation|docstring|tests?|unit tests?|changelog|pr|pull request|title|description|body|commit message|dead code|unused code|coverage|regression case|edge case|entry|comment)\b|\b(?:add|write|include|need|needs|missing|require)\b[^.]{0,40}\btests?\b/i;

const PRAISE_RE =
  /^(?:thanks|thank you|thx|looks good|lgtm|great|nice|awesome|good job|well done|love (?:this|it)|appreciate|cheers|perfect|fantastic|excellent|👍|🎉|🙌)\b/i;

const PROHIBITION_RE =
  /(?:^|[,;]\s*)(?:(?:please|pls|kindly|also|and|then|finally|additionally)\b[,:\s]*)*(?:(?:you|we)\s+)?(?:do not|don['’]?t|never|must not|mustn['’]?t|should not|shouldn['’]?t|cannot|can['’]?t|may not|no need to|no need for|refrain from)\b/i;

const CONSTRAINT_RE =
  /\b(?:history|commits?)\b[^.!?]*\b(?:intact|unchanged|untouched|as[- ]is|preserved?)\b|\b(?:must|should|needs? to|has to|have to)\s+(?:remain|stay)\s+(?:intact|unchanged|untouched|as[- ]is)\b|\b(?:keep|leave|preserve)\s+(?:the\s+)?(?:commit\s+|git\s+)?history\s+(?:intact|unchanged|untouched|as[- ]is|alone)\b/i;

const MODAL_PROHIBITION_RE =
  /(?:\b(?:should|must|may|can)\s+(?:not|never)\b|\bcannot\b|\bcan['’]?t\b)\s*(?:be\s+)?(?:rebas(?:e|ed|ing)|squash(?:ed|ing)?|force[- ]?push(?:ed|ing)?|amend(?:ed|ing)?|rewrit(?:e|ten|ing)|reset|cherry[- ]?pick(?:ked|ing)?)\b/i;

const QUESTION_START_RE =
  /^(?:why|how|what|where|when|which|who|did you|do you|does |is |are |can you explain|could you explain|what['’]s)\b/i;

const CODE_TOKEN_RE = /`([^`\n]+)`/g;
const COMMAND_RE =
  /^(?:git|npm|npx|yarn|pnpm|pip|pip3|python|pytest|cargo|go|make|docker|prettier|eslint|ruff|black|mypy|bundle|composer|poetry|uv|deno|bun)\b/i;
const FILE_RE = /(?:^|[\s"'(])((?:[\w.-]+\/)+[\w.-]+|[\w.-]+\.(?:js|jsx|ts|tsx|py|rb|go|rs|java|kt|md|json|ya?ml|toml|css|scss|html|txt|sh))(?=$|[\s"'):,;])/i;

function hashString(input) {
  let hash = 5381;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 33) ^ input.charCodeAt(i);
  }
  return (hash >>> 0).toString(36);
}

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function capitalize(text) {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function lowerFirst(text) {
  if (!text) return text;
  return text.charAt(0).toLowerCase() + text.slice(1);
}

function stripTrailingPunctuation(text) {
  return text.replace(/[\s.!?;:,]+$/g, '');
}

function normalizeText(text) {
  return String(text ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/\u00a0/g, ' ');
}

function protectSpans(text) {
  const tokens = [];
  let out = text.replace(/`[^`\n]*`/g, (match) => {
    tokens.push(match);
    return `\u0001${tokens.length - 1}\u0001`;
  });
  out = out.replace(/\b(?:e\.g|i\.e|etc|vs|approx|fig|no|cf)\.,?/gi, (match) => {
    tokens.push(match);
    return `\u0001${tokens.length - 1}\u0001`;
  });
  out = out.replace(/(?:\b[A-Za-z]\.){2,}/g, (match) => {
    tokens.push(match);
    return `\u0001${tokens.length - 1}\u0001`;
  });
  return { text: out, tokens };
}

function restoreSpans(text, tokens) {
  return text.replace(/\u0001(\d+)\u0001/g, (_, index) => tokens[Number(index)] ?? '');
}

function splitParagraph(paragraph) {
  const { text, tokens } = protectSpans(paragraph.trim());
  if (!text) return [];
  const parts = text
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"'(‘“\u0001]|$)/)
    .map((part) => restoreSpans(part, tokens).trim())
    .filter(Boolean);
  return parts;
}

export function splitIntoSegments(rawText) {
  const lines = normalizeText(rawText).split('\n');
  const segments = [];
  let buffer = [];
  let inFence = false;

  const flush = () => {
    if (!buffer.length) return;
    splitParagraph(buffer.join(' ')).forEach((part) => segments.push(part));
    buffer = [];
  };

  for (const rawLine of lines) {
    const withoutQuote = rawLine.replace(/^\s*(?:>\s*)+/, '');
    const line = withoutQuote.replace(/\s+$/g, '');

    if (/^\s*(```|~~~)/.test(line)) {
      flush();
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    if (!line.trim()) {
      flush();
      continue;
    }

    const bulletMatch = line.match(/^\s*(?:[-*+•]|\d+[.)])\s+(.*)$/);
    if (bulletMatch) {
      flush();
      buffer.push(bulletMatch[1].trim());
      continue;
    }

    buffer.push(line.trim());
  }
  flush();
  return segments;
}

function cleanOriginal(segment) {
  return segment
    .replace(/^\s*(?:[-*+•]|\d+[.)])\s+/, '')
    .replace(/\s+/g, ' ')
    .replace(/^["'“”](.*)["'“”]$/, '$1')
    .trim();
}

function stripPoliteness(segment) {
  let text = cleanOriginal(segment);
  text = text.replace(/^(?:hi|hello|hey)\b[!,.\s]*/i, '');
  text = text.replace(/^(?:thanks|thank you|thx|cheers)\b(?:\s+(?:for|so much|a lot|again)\b[^,.!?]*)?[,.!?]*\s*/i, '');
  text = text.replace(/^(?:looks good(?:\s+overall)?|lgtm|great work|nice work|good job|well done)\b[,.!?]*\s*/i, '');
  text = text.replace(/^(?:once|when)\s+(?:you(?:['’]re|\s+are)\s+)?(?:done|finished|ready)\s*[,;:\-—]+\s*/i, '');
  text = text.replace(/^(?:after that|afterwards|then)\b[,;:\-—]+\s*/i, '');
  text = text.replace(/^(?:meanwhile|in the meantime|for now|for the moment)\b[,;:\-—]+\s*/i, '');
  text = text.replace(/^(?:actually|wait|hold on|sorry|correction|on second thought|instead|rather)\b[,;:\-—]+\s*/i, '');
  text = text.replace(/^(?:also|and|then|finally|additionally)\b[,:\s]*/i, '');
  text = text.replace(/^(?:nit|nitpick)\b\s*[:,-]?\s*/i, '');
  let previous = '';
  while (previous !== text) {
    previous = text;
    text = text
      .replace(/^(?:please|pls|kindly)\s+/i, '')
      .replace(/^(?:could|can|would|will)\s+you\s+(?:please\s+|kindly\s+)?/i, '')
      .replace(/^(?:would it be possible|is it possible)\s+to\s+/i, '')
      .replace(/^(?:would|do)\s+you\s+mind\s+(?:if\s+)?/i, '')
      .replace(/^any chance\s+(?:you\s+(?:could|can|would)|we\s+(?:could|can|might)|of)\s+/i, '')
      .replace(/^(?:could|can|would|should|might|may)\s+we\s+(?:please\s+)?/i, '')
      .replace(/^(?:you\s+)?(?:might|may)\s+(?:want\s+to\s+)?consider\s+renaming\b/i, 'rename')
      .replace(/^(?:you\s+)?(?:might|may)\s+(?:want\s+to\s+)?consider\s+/i, '')
      .replace(/^(?:don['’]?t|do not|never)\s+forget\s+(?:to\s+)?/i, '')
      .replace(/^(?:i think\s+)?(?:you\s+(?:should|need to|must|can|could)|we\s+(?:need you to|would like you to))\s+/i, '')
      .replace(/^it would be (?:great|nice|good|better|helpful) if you (?:could|would)\s+/i, '')
      .replace(/^i(?:['’]d| would)\s+(?:suggest|recommend|prefer)(?:\s+that)?(?:\s+you)?\s+/i, '')
      .replace(/^we\s+(?:prefer|require|need|would like)(?:\s+that)?(?:\s+you)?(?:\s+to)?\s+/i, '')
      .replace(/^(?:maybe|perhaps)\s+/i, '')
      .replace(/^also\b[,:\s]*/i, '');
  }
  return text.trim();
}

function isProhibition(text) {
  const withoutForget = String(text ?? '').replace(/\b(?:do not|don['’]?t|never)\s+forget\b/gi, ' ').trim();
  if (/^(?:cannot|can['’]?t)\s+(?:read|find|resolve|load|open|access|reproduce|import|compile|build|parse|connect)\b/i.test(withoutForget)) {
    return false;
  }
  if (MODAL_PROHIBITION_RE.test(withoutForget)) return true;
  return PROHIBITION_RE.test(withoutForget);
}

function isConstraint(text) {
  return CONSTRAINT_RE.test(String(text ?? ''));
}

function extractCondition(text) {
  const trimmed = cleanOriginal(text);
  if (!trimmed) return null;
  if (/^(?:otherwise|if not|in that case)\b/i.test(trimmed)) {
    return {
      conditional: true,
      kind: 'otherwise',
      conditionText: '',
      conditionPhrase: 'otherwise',
      actionText: trimmed.replace(/^(?:otherwise|if not|in that case)\b[,;:\s-]*/i, '').trim(),
    };
  }
  if (OPTIONAL_CONDITION_RE.test(trimmed)) return null;

  const lead = trimmed.match(/^(if|unless|when|whenever)\b\s+([^,;.!?]{2,120}?)\s*[,;]\s*(.+)$/i);
  if (lead) {
    const conditionText = lead[2].trim();
    return {
      conditional: true,
      kind: lead[1].toLowerCase(),
      conditionText,
      conditionPhrase: `${lead[1].toLowerCase()} ${conditionText}`,
      actionText: lead[3].trim(),
    };
  }

  const suffix = trimmed.match(/^(.*?)\s+\bif\b\s+([^,;.!?]{2,120}?)[.!?]?$/i);
  if (suffix) {
    const actionText = stripTrailingPunctuation(suffix[1].trim());
    const conditionText = suffix[2].trim();
    if (actionText && hasActionCue(actionText) && !OPTIONAL_CONDITION_TAIL_RE.test(conditionText)) {
      return {
        conditional: true,
        kind: 'if',
        conditionText,
        conditionPhrase: `if ${conditionText}`,
        actionText,
      };
    }
  }

  return null;
}

function detectRevisionMarker(text) {
  const match = String(text ?? '').trim().match(REVISION_START_RE);
  return match ? match[1].toLowerCase() : null;
}

function hasActionCue(text) {
  return REQUEST_RE.test(text) || IMPERATIVE_RE.test(text) || EXPLICIT_ACTION_RE.test(text);
}

function stripClauseLead(text) {
  let out = text.trim();
  let previous = '';
  while (previous !== out) {
    previous = out;
    out = out.replace(/^(?:(?:and|then|also|so|plus|finally)\b[,:\s]*|(?:please|pls|kindly)\b\s*)/i, '');
  }
  return out.trim();
}

function splitCorrectionClauses(text) {
  const { text: protectedText, tokens } = protectSpans(text);
  const match = protectedText.match(
    /\s+and\s+(?=(?:also\s+)?(?:fix|correct)\b[^.!?]{0,60}\b(?:typo|spelling|grammar|misspell\w*)\b)/i,
  );
  if (!match) return [text];

  const left = protectedText.slice(0, match.index).trim();
  const right = protectedText.slice(match.index + match[0].length).trim();
  if (!left || !right || !hasActionCue(left)) return [text];
  return [restoreSpans(left, tokens), restoreSpans(right, tokens)];
}

const COORDINATED_OBJECT_FILLER = new Set([
  'a', 'an', 'and', 'also', 'for', 'from', 'in', 'into', 'it', 'its', 'of', 'on', 'onto', 'out',
  'please', 'that', 'the', 'their', 'them', 'these', 'this', 'those', 'to', 'up', 'with', 'your',
  'our', 'my',
]);

function normalizeActionClause(text) {
  return stripPoliteness(stripClauseLead(text))
    .replace(/^(?:we\s+(?:need to|should|must)|you\s+need to|i\s+(?:need to|should))\s+/i, '')
    .trim();
}

function hasIndependentActionDetail(text) {
  const normalized = normalizeActionClause(text);
  const match = normalized.match(IMPERATIVE_RE);
  if (!match) return false;
  const remainder = normalized
    .slice(match[0].length)
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token && !COORDINATED_OBJECT_FILLER.has(token));
  return remainder.length > 0;
}

function startsWithImperativeAction(text) {
  return IMPERATIVE_RE.test(normalizeActionClause(text));
}

function getStructuredIntentFamilies(text) {
  const intents = detectIntents(text, stripPoliteness(text));
  const families = [];
  if (
    intents.rebase ||
    intents.squash ||
    intents.conflict ||
    intents.forcePush ||
    intents.pushRequest ||
    intents.amend ||
    intents.cherryPick ||
    intents.revert ||
    intents.commitMessage ||
    intents.gitGeneric
  ) {
    families.push('git');
  }
  if (intents.ci) families.push('ci');
  if (intents.lint) families.push('lint');
  if (intents.tests) families.push('tests');
  if (intents.docs) families.push('docs');
  if (intents.codeComments) families.push('code-comments');
  if (intents.dco || intents.cla || intents.prMeta) families.push('process');
  (intents.defects || []).forEach((id) => families.push(`defect:${id}`));
  (intents.topics || []).forEach((id) => families.push(`topic:${id}`));
  return [...new Set(families)].sort().join('|');
}

function splitCoordinatedClauses(cleaned) {
  if (
    !cleaned ||
    isProhibition(cleaned) ||
    isConstraint(cleaned) ||
    extractCondition(cleaned) ||
    detectRevisionMarker(cleaned)
  ) {
    return [cleaned];
  }

  const { text, tokens } = protectSpans(cleaned);
  const parts = [];
  const conjunction = /\s+and\s+/gi;
  let start = 0;
  let match;

  while ((match = conjunction.exec(text))) {
    const previousProtected = text.slice(start, match.index).trim();
    const nextStart = match.index + match[0].length;
    const rightProtected = text.slice(nextStart).trim();
    if (!previousProtected || !rightProtected) continue;

    const previous = restoreSpans(previousProtected, tokens).trim();
    const right = restoreSpans(rightProtected, tokens).trim();
    if (!hasActionCue(previous)) continue;
    if (!hasIndependentActionDetail(previous)) continue;
    if (!startsWithImperativeAction(right)) continue;

    const previousFamily = getStructuredIntentFamilies(previous);
    const rightFamily = getStructuredIntentFamilies(right);
    if (previousFamily && previousFamily === rightFamily) continue;

    parts.push(previous);
    start = nextStart;
  }

  if (!parts.length) return [cleaned];
  parts.push(restoreSpans(text.slice(start).trim(), tokens));
  return parts
    .map((part) => part.trim().replace(/\?+$/g, '').trim())
    .filter(Boolean);
}

function splitActionClauses(segment) {
  const cleaned = cleanOriginal(segment);
  if (!cleaned || isProhibition(cleaned)) return [segment];

  const { text, tokens } = protectSpans(cleaned);
  const parts = [];
  let start = 0;
  let search = 0;

  while (search < text.length) {
    const commaIndex = text.indexOf(',', search);
    if (commaIndex === -1) break;
    search = commaIndex + 1;

    let next = commaIndex + 1;
    while (next < text.length && /\s/.test(text[next])) next += 1;

    const previous = text.slice(start, commaIndex).trim();
    const right = text.slice(next).trim();
    if (!previous || !right) continue;
    if (!hasActionCue(previous)) continue;
    if (!IMPERATIVE_RE.test(stripClauseLead(right))) continue;

    parts.push(restoreSpans(previous, tokens));
    start = next;
  }

  let clauses;
  if (!parts.length) {
    clauses = splitCorrectionClauses(cleaned).map((part) => part.trim()).filter(Boolean);
  } else {
    parts.push(restoreSpans(text.slice(start).trim(), tokens));
    clauses = parts
      .map((part) => part.trim())
      .filter(Boolean)
      .flatMap(splitCorrectionClauses)
      .map((part) => part.trim())
      .filter(Boolean);
  }

  return clauses.flatMap(splitCoordinatedClauses);
}

function extractTerms(text) {
  const scan = text.replace(/`[^`\n]*[/\\][^`\n]*`/g, ' ');
  const matched = [];
  const ids = new Set();
  for (const entry of GLOSSARY) {
    if (entry.match.test(scan)) {
      matched.push(entry);
      ids.add(entry.id);
    }
  }
  return matched.filter((entry) => {
    const suppressors = SUPPRESS_TERMS[entry.id] || [];
    return !suppressors.some((id) => ids.has(id));
  });
}

function extractCommands(text) {
  const tokens = [...text.matchAll(CODE_TOKEN_RE)].map((match) => match[1].trim());
  return [...new Set(tokens.filter((token) => COMMAND_RE.test(token)))];
}

function extractFiles(text) {
  const files = new Set();
  for (const match of text.matchAll(CODE_TOKEN_RE)) {
    const token = match[1].trim();
    if (!COMMAND_RE.test(token) && /[/\\]|\.\w{1,5}$/.test(token) && /^[\w./\\-]+$/.test(token)) {
      files.add(token);
    }
  }
  for (const match of text.matchAll(new RegExp(FILE_RE.source, 'gi'))) {
    const candidate = match[1];
    if (candidate && !COMMAND_RE.test(candidate)) files.add(candidate);
  }
  return [...files];
}

function detectQuestion(text, core, requestSignal, requestQuestion, explanationQuestion) {
  if (requestQuestion) return false;
  if (explanationQuestion) return true;
  if (QUESTION_START_RE.test(core) && /\?/.test(text)) return true;
  if (/^(?:can|could) you explain\b/i.test(core)) return true;
  if (/^(?:why|how|what|where|when|which|who)\b/i.test(core)) return true;
  if (/\?\s*$/.test(text) && !requestSignal) return true;
  return false;
}

function isStrongQuestion(core, requestQuestion) {
  if (requestQuestion) return false;
  return (
    QUESTION_START_RE.test(core) ||
    /^(?:can|could) you explain\b/i.test(core) ||
    /^(?:why|how|what|where|when|which|who)\b/i.test(core)
  );
}

function detectIntents(rawText, core, discourse = null) {
  const conditional = Boolean(discourse?.conditional);
  const scanRaw = conditional && discourse.actionText ? discourse.actionText : rawText;
  const text = scanRaw.replace(/`[^`\n]*[/\\][^`\n]*`/g, ' ');
  const scanCore = conditional && discourse.actionText ? stripPoliteness(discourse.actionText) : core;
  const explanationQuestion = EXPLANATION_QUESTION_RE.test(scanCore);
  const requestQuestion = !explanationQuestion && REQUEST_QUESTION_RE.test(scanCore);
  const questionByLead =
    !requestQuestion &&
    (explanationQuestion || (QUESTION_START_RE.test(scanCore) && /\?/.test(text)));
  const requestSignal = !questionByLead && (REQUEST_RE.test(text) || requestQuestion);
  const imperatives = !explanationQuestion && IMPERATIVE_RE.test(scanCore);
  const question = detectQuestion(text, scanCore, requestSignal, requestQuestion, explanationQuestion);
  const questionOnly = question && !requestQuestion && !conditional;
  const problem = PROBLEM_RE.test(text);
  const defects = DEFECT_GUIDE.filter((defect) => defect.match.test(text)).map((defect) => defect.id);
  let topics = TOPIC_GUIDE.filter((topic) => topic.match.test(text)).map((topic) => topic.id);

  const rebase = /\brebas(?:e|es|ed|ing)\b/i.test(text);
  const squash = /\bsquash(?:ed|es|ing)?\b/i.test(text);
  const conflict = /\bmerge[- ]?conflicts?\b|\bconflicts?\b|<<<<<<<|>>>>>>>/i.test(text);
  const forcePush = /\bforce[- ]?push(?:ed|es|ing)?\b|\bforce[- ]with[- ]lease\b/i.test(text);
  const plainPush = /\bpush(?:es|ed|ing)?\b/i.test(text) && !forcePush;
  const pushRequest =
    plainPush && (imperatives || requestSignal || /\b(?:then|and)\s+push\b/i.test(scanCore));
  const cherryPick = /\bcherry[- ]?picks?(?:ed|ing)?\b/i.test(text);
  const amend = /\bamend(?:ed|ing|s)?\b/i.test(text);
  const revert = /\brevert(?:ed|s|ing)?\b/i.test(text);
  const commitMessage =
    /\bcommit messages?\b/i.test(text) ||
    (/\bconventional commits?\b/i.test(text) && !/\b(?:PRs?|pull requests?|title)\b/i.test(text));
  const gitGeneric =
    /\bgit\b|\bcommits?\b|\bbranch(?:es)?\b|\bpush(?:ed|es|ing)?\b|\bdraft (?:PR|pull request)\b|\bupstream\b|\bremote\b|\bupstream\/main\b/i.test(
      text,
    ) &&
    !rebase &&
    !squash &&
    !conflict &&
    !forcePush &&
    !cherryPick &&
    !amend &&
    !revert;

  const ci =
    /\bCI\b|\b(?:status|automated|failing|failed|required|passing) checks?\b|\bchecks? (?:are |is )?(?:failing|failed|passing|pending)\b|\bpipeline\b|\bGitHub Actions\b|\bworkflow\b|\bbuild (?:is )?(?:failing|failed|broken)\b/i.test(
      text,
    );

  const lint =
    /\blint(?:er|ing|s)?\b|\bformat(?:ting|ted)?\b|\bprettier\b|\beslint\b|\bruff\b|\bflake8\b|\bblack\b|\bpylint\b|\bclippy\b|\bgofmt\b|\bstyle guide\b|\bcode style\b/i.test(
      text,
    );

  const tests =
    /\b(?:unit|integration|regression|automated|failing)?\s?tests?\b|\btesting\b|\btest suite\b|\bcoverage\b|\bedge cases?\b|\bregressions?\b|\bpytest\b|\bjest\b|\bvitest\b/i.test(
      text,
    );
  const testFailing =
    tests && !conditional && /\b(?:fail(?:s|ed|ing)?|broken)\b/i.test(text) && !defects.includes('flaky-test');
  const testCoverage = tests && /\bcoverage\b/i.test(text);
  const testAdd =
    tests &&
    (/\b(?:add|write|include|need|needs|missing|require|create|update|cover|make sure)\b[^.]*\btests?\b/i.test(text) ||
      /\bmissing\s+(?:unit\s+)?tests?\b|\bregression case\b|\bedge case\b/i.test(text));

  const docs =
    /\bREADME(?:\.md)?\b|\bdocs?\b|\bdocumentation\b|\bdocstrings?\b|\bchangelog\b|\bchange log\b|\bcontributing\b/i.test(
      text,
    );

  const codeComments =
    /\b(?:code|inline|source|line)\s+comments?\b|\bcomments?\s+(?:in|inside|on|for)\b[^.!?]{0,30}\b(?:code|function|method|class|variable|line|logic|implementation)\b|\b(?:add|adding|write|writing|include|including|need|needs|missing|more|some)\s+(?:more\s+|some\s+|a few\s+)?comments?\b/i.test(
      text,
    );
  if (codeComments) topics = topics.filter((id) => id !== 'code-comment');

  const dco = /\bDCO\b|\bsign[- ]?off(?:ed)?\b|\bSigned-off-by\b/i.test(text);
  const cla = /\bCLA\b|\bContributor License Agreement\b/i.test(text);

  const prMeta =
    (/\b(?:PR|pull request)\b/i.test(text) &&
      /\b(?:title|description|body|template|label|draft|ready|wip|conventional commits?|target branch)\b/i.test(text)) ||
    /\bmark (?:this |the )?(?:draft |WIP )?(?:PR |pull request )?(?:as )?ready\b/i.test(text) ||
    /\b(?:update|change|fix|reword|shorten|expand)\s+(?:the\s+)?(?:PR |pull request )?(?:title|description)\b/i.test(text);

  const codeVerbs =
    /\b(?:rename|remove|delete|replace|move|extract|simplify|refactor|split|separate|avoid|use|fix|handle|change|update|add|make|ensure|keep|drop|correct|adjust|reduce|increase|write|include|exclude|explain|clarify|link|validate|introduce|investigate)\b/i.test(
      scanCore,
    );

  const explicitAction = EXPLICIT_ACTION_RE.test(text);

  const hasActionSignal =
    requestSignal ||
    imperatives ||
    pushRequest ||
    question ||
    problem ||
    defects.length > 0 ||
    topics.length > 0 ||
    explicitAction ||
    codeComments ||
    dco ||
    cla ||
    prMeta ||
    codeVerbs && problem;

  return {
    requestSignal,
    requestQuestion,
    explanationQuestion,
    imperatives,
    question,
    questionOnly,
    questionLead: question && isStrongQuestion(scanCore, requestQuestion),
    conditional,
    conditionKind: discourse?.kind || null,
    conditionText: discourse?.conditionText || '',
    conditionPhrase: discourse?.conditionPhrase || '',
    conditionAction: discourse?.actionText || '',
    revisionMarker: discourse?.revisionMarker || null,
    problem,
    rebase,
    squash,
    conflict,
    forcePush,
    pushRequest,
    cherryPick,
    amend,
    revert,
    commitMessage,
    gitGeneric,
    ci,
    lint,
    tests,
    testFailing,
    testCoverage,
    testAdd,
    docs,
    codeComments,
    dco,
    cla,
    prMeta,
    codeVerbs,
    explicitAction,
    defects,
    topics,
    hasActionSignal,
  };
}

function isPraiseOnly(text, intents) {
  if (!PRAISE_RE.test(text)) return false;
  return !(
    intents.requestSignal ||
    intents.imperatives ||
    intents.pushRequest ||
    intents.question ||
    intents.problem ||
    intents.explicitAction ||
    intents.dco ||
    intents.cla ||
    intents.prMeta ||
    intents.rebase ||
    intents.squash ||
    intents.conflict ||
    intents.forcePush ||
    intents.ci ||
    intents.lint ||
    intents.tests ||
    intents.docs ||
    intents.codeComments ||
    (intents.defects && intents.defects.length > 0) ||
    (intents.topics && intents.topics.length > 0)
  );
}

function truncateTitle(text, max = 76) {
  if (text.length <= max) return text;
  let slice = text.slice(0, max - 1);
  const backticks = (slice.match(/`/g) || []).length;
  if (backticks % 2 === 1) slice = slice.slice(0, slice.lastIndexOf('`'));
  const lastSpace = slice.lastIndexOf(' ');
  if (lastSpace > max * 0.6) slice = slice.slice(0, lastSpace);
  return `${slice.replace(/[\s,;:—–-]+$/g, '')}…`;
}

function joinParts(parts) {
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0];
  if (parts.length === 2) return `${parts[0]} and ${parts[1]}`;
  return `${parts.slice(0, -1).join(', ')}, and ${parts[parts.length - 1]}`;
}

function buildIntentTitleParts(intents) {
  const parts = [];
  if (intents.rebase) parts.push('rebase onto the latest main');
  if (intents.squash) parts.push('squash your commits');
  if (intents.conflict) parts.push('resolve the merge conflict');
  if (intents.forcePush && !intents.rebase && !intents.squash) {
    parts.push('force-push safely with `--force-with-lease`');
  }
  if (intents.pushRequest) parts.push('push your updated branch');
  if (intents.amend) parts.push('amend your last commit');
  if (intents.cherryPick) parts.push('cherry-pick the commit');
  if (intents.revert) parts.push('revert the commit');
  if (intents.commitMessage) parts.push('update the commit message');
  if (intents.ci && intents.lint) {
    parts.push('fix the failing CI checks and lint issues');
  } else if (intents.ci) {
    parts.push('fix the failing CI checks');
  } else if (intents.lint) {
    parts.push('fix lint and formatting issues');
  }
  if (intents.tests && !(intents.defects && intents.defects.includes('flaky-test'))) {
    if (intents.testFailing) parts.push('fix the failing tests');
    else if (intents.testCoverage) parts.push('add tests to raise coverage');
    else parts.push('add or update tests');
  }
  if (intents.docs) parts.push('update the documentation');
  if (intents.codeComments) parts.push('add or update code comments');
  if (intents.dco) parts.push('add the required DCO sign-off');
  if (intents.cla) parts.push('sign the CLA');
  if (intents.prMeta) parts.push('tidy up the pull request details');
  (intents.defects || []).forEach((id) => {
    const guide = DEFECTS_BY_ID[id];
    if (guide) parts.push(lowerFirst(guide.title));
  });
  (intents.topics || []).forEach((id) => {
    const guide = TOPICS_BY_ID[id];
    if (guide) parts.push(lowerFirst(guide.title));
  });
  return parts;
}

function buildTitle(core, intents, fallback) {
  const hasSpecific =
    intents.rebase ||
    intents.squash ||
    intents.conflict ||
    intents.forcePush ||
    intents.pushRequest ||
    intents.amend ||
    intents.cherryPick ||
    intents.revert ||
    intents.commitMessage ||
    intents.ci ||
    intents.lint ||
    intents.tests ||
    intents.docs ||
    intents.codeComments ||
    intents.dco ||
    intents.cla ||
    intents.prMeta ||
    (intents.defects && intents.defects.length > 0) ||
    (intents.topics && intents.topics.length > 0);

  const cleanCore = capitalize(
    core
      .replace(/^(?:also|and|then|finally)\b[,:\s]*/i, '')
      .replace(/[\s.!?;:,]+$/g, ''),
  );

  if (intents.questionOnly && cleanCore) {
    return truncateTitle(/\?\s*$/.test(cleanCore) ? cleanCore : `${cleanCore}?`);
  }

  if (intents.conditional && cleanCore) {
    return truncateTitle(cleanCore);
  }

  if (intents.question && !hasSpecific && !intents.problem) {
    return truncateTitle(`${cleanCore}?`);
  }

  const startsImperative = IMPERATIVE_RE.test(cleanCore);
  if (
    startsImperative &&
    cleanCore.length <= 76 &&
    !intents.dco &&
    !(intents.blockedKeys && intents.blockedKeys.length > 0)
  ) {
    return truncateTitle(cleanCore);
  }

  if (hasSpecific) {
    const parts = buildIntentTitleParts(intents);
    if (parts.length) return truncateTitle(capitalize(joinParts(parts)));
  }

  if (cleanCore) return truncateTitle(cleanCore);
  return truncateTitle(capitalize(fallback || 'Reviewer request'));
}

function chooseCategory(intents) {
  if (intents.questionOnly) return 'question';
  if (
    intents.rebase ||
    intents.squash ||
    intents.conflict ||
    intents.forcePush ||
    intents.pushRequest ||
    intents.cherryPick ||
    intents.amend ||
    intents.revert ||
    intents.commitMessage ||
    intents.gitGeneric
  ) {
    if (!intents.tests && !intents.lint && !intents.ci && !intents.docs && !intents.dco && !intents.cla && !intents.prMeta) {
      return 'git';
    }
  }
  if (
    intents.rebase ||
    intents.squash ||
    intents.conflict ||
    intents.forcePush ||
    intents.pushRequest ||
    intents.amend ||
    intents.cherryPick ||
    intents.revert
  ) {
    return 'git';
  }
  if (intents.ci) return 'ci';
  if (intents.tests) return 'testing';
  if (intents.lint) return 'style';
  if (intents.dco || intents.cla || intents.prMeta) return 'process';
  if (intents.defects && intents.defects.includes('typo')) return 'docs';
  if (intents.docs) return 'docs';
  if (intents.codeComments) return 'code';
  if (intents.questionLead) return 'question';
  if (intents.question && !intents.requestSignal && !intents.imperatives) return 'question';
  if (intents.defects && intents.defects.length) return 'code';
  if (intents.topics && intents.topics.length) return 'code';
  if (intents.codeVerbs || intents.problem || intents.imperatives || intents.requestSignal) return 'code';
  return 'general';
}

function choosePriority(text, intents) {
  if (intents.questionOnly) return 'medium';

  const beforeMergeSuffix = String.raw`\b(?:\s+before\s+(?:we\s+)?(?:can\s+)?merg(?:e|ing))?`;
  const highScan = String(text ?? '')
    .replace(new RegExp(String.raw`\b(?:not|never)\s+(?:a\s+)?(?:strictly\s+)?(?:required|necessary|needed|mandatory|blocking|a blocker|critical|urgent)\b${beforeMergeSuffix}`, 'gi'), ' ')
    .replace(
      new RegExp(
        String.raw`\b(?:isn['’]?t|aren['’]?t|wasn['’]?t|weren['’]?t|is not|are not|was not|were not)\s+(?:strictly\s+)?(?:required|necessary|needed|mandatory|blocking|a blocker|critical|urgent)\b${beforeMergeSuffix}`,
        'gi',
      ),
      ' ',
    )
    .replace(/\bno need (?:to|for)\b/gi, ' ')
    .replace(/\b(?:don['’]?t|do not|doesn['’]?t|does not)\s+have to\b/gi, ' ');

  const mandatoryOverride = /\b(?:not|never)\s+optional\b|\banything but optional\b/i.test(text);
  if (
    mandatoryOverride ||
    /\b(blocker|blocking|must|mandatory|required|request(?:ed|ing)? changes?|security|vulnerab\w*|data loss|critical|does not work|not working|merge[- ]?gating|merge blocker)\b/i.test(
      highScan,
    ) ||
    /\bbefore\s+(?:we\s+)?(?:can\s+)?merg(?:e|ing)\b/i.test(highScan) ||
    (!intents.conditional && (intents.testFailing || intents.ci)) ||
    (intents.defects || []).some((id) => DEFECTS_BY_ID[id]?.severity === 'high') ||
    (intents.conflict && (intents.rebase || /merge conflict/i.test(text)))
  ) {
    return 'high';
  }
  if (
    /\b(nit|nitpick|optional|non[- ]?blocking|not blocking|not a blocker|not required|not necessary|not needed|no need|minor|if possible|when you have time|take it or leave it|not a big deal|nice to have|would be (?:great|nice|good|helpful)|might (?:consider|want to)|may (?:consider|want to)|you might|you may|feel free|could possibly|(?:isn['’]?t|aren['’]?t|wasn['’]?t|weren['’]?t)\s+(?:strictly\s+)?(?:required|necessary|needed|mandatory|blocking|a blocker|critical|urgent))\b/i.test(
      text,
    )
  ) {
    return 'low';
  }
  return 'medium';
}

function buildExplanation(core, intents, text = '') {
  const parts = [];
  const base = stripTrailingPunctuation(core);

  if (intents.questionOnly) {
    return 'The reviewer is asking a question about your change rather than requesting an edit. Reply with a short explanation that answers what they asked.';
  }

  if (intents.conditional) {
    const condition = intents.conditionPhrase || 'the stated condition';
    parts.push(
      `This request is conditional: it applies only ${condition}. Treat the situation as hypothetical until you confirm the condition is true.`,
    );
  }

  if (intents.rebase) {
    parts.push(
      'Your branch is behind the latest main, and the reviewer wants your commits replayed on top of it. This keeps the history clean and avoids conflicts later.',
    );
  }
  if (intents.conflict) {
    parts.push(
      'Git found two versions of the same lines. Pick the lines that should stay, delete the conflict markers, and finish the rebase or merge.',
    );
  }
  if (intents.squash) {
    parts.push(
      'You have several commits and the reviewer wants them combined into one clear commit. That keeps the project history easy to read.',
    );
  }
  if (intents.forcePush && !intents.rebase && !intents.squash) {
    parts.push(
      '"Force pushing" replaces the branch history on GitHub. Use `--force-with-lease` so you never overwrite changes you have not seen.',
    );
  }
  if (intents.pushRequest) {
    parts.push(
      'The reviewer wants your latest commits on the pull request so they can see the update. Push your branch after you finish the other changes.',
    );
  }
  if (intents.amend) {
    parts.push(
      'Amending lets you edit your most recent commit instead of adding another one. You will then update the PR branch with `--force-with-lease`.',
    );
  }
  if (intents.cherryPick) {
    parts.push('Cherry-picking copies one specific commit from another branch onto your current branch.');
  }
  if (intents.revert) {
    parts.push('Reverting undoes a commit safely by adding a new commit that does the opposite, without rewriting history.');
  }
  if (intents.commitMessage) {
    parts.push(
      'The reviewer wants a clearer commit message that follows the project convention, like `feat: add export button` or `fix: handle empty input`.',
    );
  }
  if (
    intents.tests &&
    !(intents.defects && intents.defects.includes('flaky-test')) &&
    !(intents.conditional && !intents.testAdd && !intents.testCoverage && !intents.testFailing)
  ) {
    if (intents.testFailing) {
      parts.push('An automated test is failing. Run the tests locally, fix the cause, and make sure they all pass again.');
    } else if (intents.testCoverage) {
      parts.push(
        'The reviewer wants automated tests to cover more of the new code so future changes cannot break it unnoticed.',
      );
    } else {
      const caseLabel = /\bregressions?\b/i.test(text)
        ? 'the regression case'
        : /\bedge cases?\b/i.test(text)
          ? 'the edge case'
          : 'the tricky case';
      parts.push(
        `The reviewer wants an automated test that proves this change works, including ${caseLabel} they mentioned.`,
      );
    }
  }
  if (intents.ci) {
    parts.push(
      intents.conditional
        ? 'The reviewer wants you to check the CI result and handle a failing check only if the condition is true; do not assume it has already failed.'
        : 'One of the automated checks on your pull request failed. Open the check log, find the first real error, fix it locally, and push again.',
    );
  }
  if (intents.lint) {
    parts.push(
      'The project has automatic style rules. The reviewer wants your code to follow them so it matches the rest of the codebase.',
    );
  }
  if (intents.docs) {
    parts.push(
      'The reviewer wants the documentation to match your code. Update the README, docstring, or changelog they mentioned so future readers are not misled.',
    );
  }
  if (intents.codeComments) {
    parts.push(
      'The reviewer wants short comments in the source code so the next reader can understand what this part does and why. Add them beside the relevant logic in the code file.',
    );
  }
  if (intents.dco) {
    parts.push(
      'This project requires a DCO sign-off on every commit. It is a `Signed-off-by` line saying you wrote the code and may share it.',
    );
  }
  if (intents.cla) {
    parts.push(
      'This project asks contributors to sign its Contributor License Agreement (CLA) once before changes can be merged.',
    );
  }
  if (intents.prMeta) {
    parts.push(
      'The reviewer wants the pull request itself tidied up - its title, description, or draft status - so it is ready for a proper review.',
    );
  }
  (intents.defects || []).forEach((id) => {
    const guide = DEFECTS_BY_ID[id];
    if (guide) parts.push(guide.explanation);
  });
  (intents.topics || []).forEach((id) => {
    const guide = TOPICS_BY_ID[id];
    if (guide) parts.push(guide.explanation);
  });
  if (intents.question) {
    parts.push(
      'The reviewer is asking a question about your change. Reply in the comment thread with a short explanation; if your answer reveals a needed code change, make it and push.',
    );
  }

  if (parts.length === 0) {
    if (!base) return 'The reviewer wants you to make the change described in the comment.';
    if (intents.gitGeneric) {
      return 'The reviewer wants a Git change here. Check your branch and recent commits, make the smallest matching change, and verify the result before pushing.';
    }
    if (intents.problem) {
      return 'The reviewer noticed something that is not working as expected. Make the smallest change that fixes that behavior, then test the case they described and nearby cases.';
    }
    if (intents.codeVerbs || intents.imperatives || intents.requestSignal) {
      return 'The reviewer wants a focused edit here. Read the quoted comment for the exact wording they expect, make the smallest matching change, and run the relevant tests to check nothing else broke.';
    }
    return 'The reviewer left feedback that needs a small follow-up. Read their comment, make the requested change if it is still needed, and reply on the pull request to confirm what you did.';
  }

  return parts.slice(0, 5).join(' ');
}

function buildSteps(core, text, intents, commands, files, context = {}) {
  const steps = [];
  const branch = /\bmaster\b/i.test(text) && !/\bmain\b/i.test(text) ? 'master' : 'main';
  const remote = /\borigin\b/i.test(text) && !/\bupstream\b/i.test(text) ? 'origin' : 'upstream';
  const otherRemote = remote === 'upstream' ? 'origin' : 'upstream';
  const fileList = files.length
    ? files.map((file) => `\`${file}\``).join(', ')
    : 'the file(s) mentioned in the comment';
  const renameMatch = text.match(/rename\s+`?([\w./-]+)`?\s+to\s+`?([\w./-]+)`?/i);

  if (intents.questionOnly) {
    return [
      'Reply directly in the comment thread with a short, friendly explanation that answers the question.',
      'Point to the relevant code or reasoning, and only make a code change if the reviewer follows up by asking for one.',
    ];
  }

  if (intents.conditional) {
    const condition = intents.conditionPhrase || 'the stated condition';
    steps.push(`Check the condition first: ${condition}.`);
    if (intents.conditionAction) {
      steps.push(`If the condition is true, ${lowerFirst(stripTrailingPunctuation(intents.conditionAction))}.`);
    }
    steps.push('If the condition is false, leave that part unchanged.');
  }

  if (intents.rebase) {
    steps.push(
      `Fetch the newest project code, then replay your commits on top of it: \`git fetch ${remote} && git rebase ${remote}/${branch}\`.`,
      `If your repo calls the main remote \`${otherRemote}\` instead, use that name in both commands.`,
      'If Git reports a conflict, open each file, keep the correct lines, delete the `<<<<<<<`, `=======`, and `>>>>>>>` markers, then run `git add <file>` and `git rebase --continue`.',
      'Repeat until the rebase finishes; check the result with `git log --oneline -5`.',
    );
  } else if (intents.conflict) {
    steps.push(
      'Open the conflicted file(s) listed by Git and search for the markers `<<<<<<<`, `=======`, and `>>>>>>>`.',
      'Keep the lines that should remain, delete all three marker lines, and save the file.',
      'Stage the resolved file with `git add <file>`, then continue with `git rebase --continue` (or `git commit` if you were merging).',
    );
  }
  if (intents.squash) {
    steps.push(
      'Count the commits on your branch with `git log --oneline` and compare against the base branch.',
      'Start an interactive rebase for your last commits, replacing `3` with that count: `git rebase -i HEAD~3`.',
      'In the editor, leave `pick` on the first line and change `pick` to `squash` on the others, then save and close.',
      'Write one clear commit message when Git asks, and confirm with `git log --oneline -3`.',
    );
  }
  if (intents.amend) {
    steps.push(
      'Stage any extra files if needed, then edit the last commit with `git commit --amend`.',
      'Update the commit message or contents in the editor, save, and close.',
    );
  }
  if (intents.cherryPick) {
    steps.push(
      'Find the commit you need with `git log --oneline` on the other branch.',
      'Switch to your branch and run `git cherry-pick <commit-hash>`, resolving conflicts if they appear.',
    );
  }
  if (intents.revert) {
    steps.push(
      'Find the commit to undo with `git log --oneline`.',
      'Run `git revert <commit-hash>` and save the default revert message.',
    );
  }
  if (intents.commitMessage) {
    steps.push(
      'Look at your latest message with `git log -1`.',
      'Rewrite it with `git commit --amend` using the project format, for example `fix: handle empty search input`.',
    );
  }
  if (intents.gitGeneric && !intents.rebase && !intents.squash && !intents.conflict && !intents.pushRequest && !intents.amend && !intents.cherryPick && !intents.revert && !intents.commitMessage) {
    steps.push(
      'Check where you are before changing anything: `git status` and `git log --oneline -5`.',
      `Follow the Git instruction above, then verify the branch with \`git branch --show-current\`.`,
    );
  }

  if (
    intents.tests &&
    !(intents.defects && intents.defects.includes('flaky-test')) &&
    !(intents.conditional && !intents.testAdd && !intents.testCoverage && !intents.testFailing)
  ) {
    if (intents.testFailing) {
      steps.push(
        'Find the failing test name in the PR checks or by running the test command locally.',
        'Read the first error message and fix the cause in your code (or update the test if the old expectation is wrong).',
        'Re-run the tests until they pass.',
      );
    } else if (intents.testCoverage) {
      steps.push(
        'Run the tests with coverage enabled and open the report to see uncovered lines.',
        'Add tests for the most important untested branches and edge cases.',
        'Run coverage again and confirm it meets the threshold the reviewer mentioned.',
      );
    } else {
      steps.push(
        `Look for the test folder near ${fileList} (common names: \`test\`, \`tests\`, \`spec\`, \`__tests__\`).`,
        'Write a test for the new behavior and the tricky case the reviewer mentioned. It should fail before your fix and pass after it.',
        'Run the project test command (for example `npm test` or `pytest`); check `package.json` or the README if unsure.',
      );
    }
  }

  if (intents.ci) {
    if (intents.conditional) {
      steps.push(
        'Check the CI result first; if it is failing, open the failing check log and note the first real error.',
        'Reproduce and fix the failure only after the condition is confirmed, then re-run the check.',
      );
    } else {
      steps.push(
        'Open your pull request on GitHub and click "Checks" (or "Details") next to the failing check.',
        'Scroll to the first real error in the log and note which file and command failed.',
        'Reproduce it locally with the same command, fix the cause, and run it again until it passes.',
      );
    }
  }

  if (intents.lint) {
    if (commands.length) {
      steps.push(`Run the command the reviewer suggested: \`${commands.join('` and `')}\`.`);
    } else {
      steps.push(
        'Find the project lint/format command in `package.json`, `Makefile`, or `CONTRIBUTING.md` and run it.',
      );
    }
    steps.push(
      'Fix the reported issues, or let the formatter auto-fix them (for example `npx prettier --write .` or `ruff format .`).',
      'Run the command again until it reports no errors.',
    );
  }

  if (intents.docs) {
    steps.push(
      `Open the documentation mentioned (${/\bREADME\b/i.test(text) ? 'the README' : /\bchangelog\b|\bchange log\b/i.test(text) ? 'the changelog' : 'the docstring or docs page'}).`,
      'Update it to describe what your code actually does now, using the same tone and format as the surrounding text.',
      'Preview the Markdown or rendered docs to check headings, links, and code examples.',
    );
  }

  if (intents.codeComments) {
    steps.push(
      'Open the source file and find the function, branch, or line the reviewer wants clarified.',
      'Add short inline comments beside the relevant logic that explain why it works this way, and update any existing comment that is now out of date.',
      'Run the tests or linter, then check that each comment still matches the code around it.',
    );
  }

  if (intents.dco) {
    steps.push(
      'Add a sign-off to your most recent commit: `git commit --amend --signoff --no-edit`.',
      'If you have several commits, run `git rebase --signoff <base-branch>` to sign them all.',
      'Confirm the new message contains `Signed-off-by: Your Name <email>` with `git log -1`.',
    );
  }

  if (intents.cla) {
    steps.push(
      'Open the CLA link in the PR checks or the project contributing guide.',
      'Sign in and submit the form using the same email address as your commits.',
      'Wait for the CLA check to turn green — no code change is needed.',
    );
  }

  if (intents.prMeta) {
    steps.push(
      'Open your pull request page on GitHub and click "Edit" next to the title or description.',
      /\bconventional commits?\b/i.test(text)
        ? 'Rename the title in the form `type: short summary`, e.g. `feat: add CSV export`.'
        : 'Make the title or description clearly say what changed and why.',
      /\b(draft|wip|ready)\b/i.test(text)
        ? 'If the PR is a draft, click "Ready for review" once the change is complete.'
        : 'Save the changes — editing the title or description does not need a new commit.',
    );
  }

  if (intents.question) {
    steps.push(
      'Reply directly in the comment thread with a short, friendly explanation of your choice.',
      'If the answer reveals a real improvement, make the code change, push it, and mention it in your reply.',
    );
  }

  (intents.defects || []).forEach((id) => {
    const guide = DEFECTS_BY_ID[id];
    if (guide) steps.push(...guide.steps);
  });

  (intents.topics || []).forEach((id) => {
    const guide = TOPICS_BY_ID[id];
    if (guide) steps.push(...guide.steps);
  });

  const codeSpecific =
    intents.rebase ||
    intents.squash ||
    intents.conflict ||
    intents.forcePush ||
    intents.pushRequest ||
    intents.cherryPick ||
    intents.amend ||
    intents.revert ||
    intents.commitMessage ||
    intents.ci ||
    intents.lint ||
    intents.docs ||
    intents.codeComments ||
    intents.dco ||
    intents.cla ||
    intents.prMeta ||
    intents.tests ||
    intents.question ||
    intents.conditional ||
    (intents.defects && intents.defects.length > 0) ||
    (intents.topics && intents.topics.length > 0);

  if (intents.forcePush && !intents.rebase && !intents.squash && !intents.amend) {
    steps.push('Send the rewritten branch to GitHub safely: `git push --force-with-lease`.');
  }

  if (intents.pushRequest) {
    steps.push(
      context.hasPositiveRewrite
        ? 'Send the updated branch to GitHub safely after your rewrite: `git push --force-with-lease`.'
        : 'Push your branch to GitHub: `git push`.',
    );
  }

  if (!codeSpecific && (intents.codeVerbs || intents.problem || intents.requestSignal || intents.imperatives)) {
    if (renameMatch) {
      steps.push(`Rename \`${renameMatch[1]}\` to \`${renameMatch[2]}\` in its definition and every place it is used.`);
    } else if (/\bdead code\b|\bunused (?:code|variable|import|function|parameter)\b/i.test(text)) {
      steps.push('Delete the unused code the reviewer pointed out, then re-run tests and lint to make sure nothing depended on it.');
    } else if (files.length) {
      steps.push(`Open ${fileList} and make the requested change.`);
    } else {
      steps.push('Make the requested change in the file(s) mentioned in the comment, keeping it focused on this one request.');
    }
    steps.push('Run the project tests or linter if it has them, so you catch problems before the reviewer does.');
  }

  const unique = [];
  const seen = new Set();
  for (const step of steps) {
    const key = step.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(step);
  }
  return unique;
}

function needsPush(intents) {
  if (intents.questionOnly) return false;
  return Boolean(
    intents.rebase ||
      intents.squash ||
      intents.conflict ||
      intents.forcePush ||
      intents.pushRequest ||
      intents.cherryPick ||
      intents.amend ||
      intents.revert ||
      intents.commitMessage ||
      intents.tests ||
      intents.ci ||
      intents.lint ||
      intents.docs ||
      intents.codeComments ||
      intents.dco ||
      intents.codeVerbs ||
      intents.problem ||
      intents.imperatives ||
      intents.requestSignal ||
      intents.conditional ||
      (intents.defects && intents.defects.length > 0) ||
      (intents.topics && intents.topics.length > 0),
  );
}

function addFinalPushStep(steps, intents, context = {}) {
  if (intents.questionOnly) return steps;
  if (intents.pushRequest || context.hasExplicitPush || context.forbidsPush) return steps;
  const modifying =
    intents.rebase ||
    intents.squash ||
    intents.conflict ||
    intents.forcePush ||
    intents.cherryPick ||
    intents.amend ||
    intents.revert ||
    intents.commitMessage ||
    intents.tests ||
    intents.ci ||
    intents.lint ||
    intents.docs ||
    intents.codeComments ||
    intents.dco ||
    intents.conditional ||
    (intents.defects && intents.defects.length > 0) ||
    (intents.topics && intents.topics.length > 0);
  if (intents.question && !modifying) return steps;
  if (!needsPush(intents)) return steps;
  if (intents.cla && !modifying) return steps;
  if (intents.prMeta && !modifying) return steps;

  const rewrite = intents.rebase || intents.squash || intents.amend || intents.dco || intents.forcePush;
  if (rewrite && context.forbidsForcePush) return steps;
  const step = rewrite
    ? 'Update the pull request with your rewritten history: `git push --force-with-lease`.'
    : 'Commit and push your update: `git add . && git commit -m "Address review feedback" && git push`.';

  if (steps.some((existing) => /git push/.test(existing))) return steps;
  return [...steps, step];
}

function detectProhibitedActionDetails(text, intents) {
  const details = [];
  const add = (condition, key, label) => {
    if (condition && !details.some((detail) => detail.key === key)) details.push({ key, label });
  };
  add(intents.rebase || /\brebas(?:e|es|ed|ing)\b/i.test(text), 'rebase', 'rebase');
  add(intents.squash || /\bsquash/i.test(text), 'squash', 'squash');
  add(intents.forcePush || /\bforce[- ]?push(?:ed|es|ing)?\b|--force(?:-with-lease)?\b/i.test(text), 'forcePush', 'force-push');
  add(intents.amend || /\bamend/i.test(text), 'amend', 'amend');
  add(intents.cherryPick || /\bcherry[- ]?pick/i.test(text), 'cherryPick', 'cherry-pick');
  add(intents.revert || /\brevert/i.test(text), 'revert', 'revert');
  add(/\breset\b/i.test(text), 'reset', 'reset');

  const withoutForce = text.replace(
    /\bforce[- ]?push(?:ed|es|ing)?\b|\bforce[- ]?with[- ]?lease\b|--force(?:-with-lease)?\b/gi,
    ' ',
  );
  add(/\bpush(?:es|ed|ing)?\b/i.test(withoutForce), 'push', 'push the branch');
  if (!details.length) add(/\brewrite\b/i.test(text), 'rewrite', 'rewrite the history');
  return details;
}

function detectProhibitedActions(text, intents) {
  return detectProhibitedActionDetails(text, intents).map((detail) => detail.label);
}

const REWRITE_ACTION_KEYS = ['rebase', 'squash', 'amend', 'forcePush', 'reset', 'cherryPick', 'revert'];

function expandBlockedActionKeys(details) {
  const keys = new Set(details.map((detail) => detail.key));
  if (keys.has('rewrite')) REWRITE_ACTION_KEYS.forEach((key) => keys.add(key));
  if (keys.has('push')) keys.add('forcePush');
  return keys;
}

function getPositiveRewriteKeys(intents) {
  const keys = [];
  if (intents.rebase) keys.push('rebase');
  if (intents.squash) keys.push('squash');
  if (intents.amend) keys.push('amend');
  if (intents.forcePush) keys.push('forcePush');
  if (intents.pushRequest) keys.push('push');
  if (intents.cherryPick) keys.push('cherryPick');
  if (intents.revert) keys.push('revert');
  return keys;
}

function hasNonRewriteSpecificIntent(intents) {
  return Boolean(
    intents.ci ||
      intents.lint ||
      intents.tests ||
      intents.docs ||
      intents.codeComments ||
      intents.dco ||
      intents.cla ||
      intents.prMeta ||
      intents.question ||
      intents.conflict ||
      intents.commitMessage ||
      (intents.defects && intents.defects.length > 0) ||
      (intents.topics && intents.topics.length > 0) ||
      intents.codeVerbs,
  );
}

function clearBlockedIntents(intents, blockedKeys) {
  const next = { ...intents };
  if (blockedKeys.has('rebase')) next.rebase = false;
  if (blockedKeys.has('squash')) next.squash = false;
  if (blockedKeys.has('amend')) next.amend = false;
  if (blockedKeys.has('forcePush')) next.forcePush = false;
  if (blockedKeys.has('push')) next.pushRequest = false;
  if (blockedKeys.has('cherryPick')) next.cherryPick = false;
  if (blockedKeys.has('revert')) next.revert = false;
  next.blockedKeys = [...blockedKeys];
  next.hasActionSignal = true;
  return next;
}

function joinOrParts(parts) {
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0];
  if (parts.length === 2) return `${parts[0]} or ${parts[1]}`;
  return `${parts.slice(0, -1).join(', ')}, or ${parts[parts.length - 1]}`;
}

function buildConstraintContent(text, core, intents, options = {}) {
  const base = stripTrailingPunctuation(core) || stripTrailingPunctuation(text) || 'keep this restriction';
  const actions = detectProhibitedActions(text, intents);
  const actionsText = joinOrParts(actions);
  const approvalGate = /\buntil\b[^.!?]*\b(?:confirm\w*|approv\w*|authoriz\w*|permission|sign[- ]?off|rewritten)\b/i.test(
    text,
  );
  let explanation = actions.length
    ? `This is a restriction from the reviewer: do not ${actionsText}. Leave that part of the branch unchanged while you handle the other requests.`
    : `This is a restriction from the reviewer, not a step to run: ${lowerFirst(base)}. Follow it while you handle the other requests.`;
  if (options.superseded?.length) {
    explanation += ` This revision replaces an earlier request for the same action; keep it on hold instead of doing both.`;
  }
  if (approvalGate) {
    explanation += ` This is a temporary hold: do not ${actions.length ? actionsText : 'make that change'} until the required confirmation is given.`;
  }

  const steps = [];
  if (actions.length) {
    steps.push(`Do not ${actionsText} as part of this request.`);
  } else {
    steps.push(`Do not make a change that breaks this restriction: ${lowerFirst(base)}.`);
  }
  if (approvalGate) {
    steps.push(
      `Wait for the approval or confirmation described in the comment before doing that action; while waiting, do not rewrite history or force-push.`,
    );
  }
  if (
    /\bhistory|commits?\b/i.test(text) &&
    /\b(?:intact|unchanged|untouched|as[- ]is|preserved?|linear|clean|remain|stay)\b/i.test(text)
  ) {
    steps.push(
      'Leave the existing commit history as it is and do not rewrite, rebase, or squash commits unless the reviewer asks for a separate change.',
    );
  } else {
    steps.push('Keep this restriction in mind while completing the other requests, and ask the reviewer if a step seems to conflict with it.');
  }

  return { title: truncateTitle(capitalize(base)), explanation, steps };
}

function buildDocumentContext(units) {
  const context = {
    hasPositiveRewrite: false,
    hasExplicitPush: false,
    forbidsPush: false,
    forbidsForcePush: false,
    blockedActions: new Set(),
  };

  units.forEach((unit) => {
    const { original, intents, constraint } = unit;
    if (unit.attachedTo != null || unit.suppressed) return;
    if (!constraint) {
      if (intents.rebase || intents.squash || intents.amend || intents.dco || intents.forcePush) {
        context.hasPositiveRewrite = true;
      }
      if (intents.pushRequest) context.hasExplicitPush = true;
      return;
    }
    if (intents.conditional) return;

    const details = detectProhibitedActionDetails(original, intents);
    const keys = expandBlockedActionKeys(details);
    keys.forEach((key) => context.blockedActions.add(key));
    if (keys.has('push')) {
      context.forbidsPush = true;
      context.forbidsForcePush = true;
    }
    if (['forcePush', 'rebase', 'squash', 'amend', 'rewrite', 'reset', 'cherryPick', 'revert'].some((key) => keys.has(key))) {
      context.forbidsForcePush = true;
    }
  });

  return context;
}

const DUPLICATE_STOP_WORDS = new Set([
  'a', 'about', 'above', 'add', 'adding', 'adjust', 'after', 'again', 'all', 'also', 'an', 'and', 'any',
  'are', 'as', 'at', 'be', 'been', 'before', 'being', 'below', 'behaviour', 'behavior', 'but', 'by',
  'can', 'case', 'change', 'changing', 'check', 'class', 'clean', 'code', 'comment', 'comments',
  'consider', 'correct', 'correcting', 'could', 'create', 'creating', 'current', 'currently',
  'delete', 'deleting', 'did', 'different', 'do', 'doc', 'docs', 'documentation', 'does', 'drop',
  'edge', 'ensure', 'existing', 'explain', 'file', 'files', 'finally', 'fix', 'fixing', 'following',
  'for', 'from', 'function', 'handle', 'handling', 'has', 'have', 'here', 'if', 'in', 'include',
  'including', 'increase', 'introduce', 'is', 'issue', 'it', 'its', 'just', 'keep', 'kindly', 'let',
  'line', 'lines', 'make', 'may', 'me', 'method', 'might', 'modify', 'more', 'most', 'move', 'moving',
  'must', 'my', 'need', 'needed', 'needs', 'new', 'old', 'on', 'or', 'our', 'over', 'please', 'pls',
  'problem', 'really', 'reduce', 'related', 'relevant', 'remove', 'removing', 'rename', 'renaming',
  'replace', 'replacing', 'request', 'requests', 'run', 'running', 'same', 'scenario', 'should',
  'simplify', 'situation', 'some', 'split', 'sure', 'that', 'the', 'then', 'there', 'these', 'this',
  'those', 'to', 'update', 'updating', 'us', 'use', 'using', 'variable', 'very', 'was', 'we', 'were',
  'when', 'whenever', 'will', 'with', 'would', 'write', 'writing', 'you', 'your', 'adds', 'added',
  'allows', 'allow', 'allowing', 'mentions', 'mention', 'mentioning', 'says', 'saying', 'still',
  'asap', 'blocker', 'blocking', 'critical', 'mandatory', 'merge', 'merging', 'nonblocking',
  'optional', 'required', 'urgent', 'no', 'not', 'never', 'test', 'tests', 'testing', 'unit',
  'integration', 'functional', 'smoke', 'e2e', 'readme', 'changelog', 'docstring', 'contributing',
  'cases', 'cover', 'covers', 'covering', 'outdated', 'stale', 'document', 'documents', 'documenting',
  'describe', 'describing', 'verify', 'verifying', 'checks', 'checking',
]);

const PRIORITY_RANK = { low: 1, medium: 2, high: 3 };

function getDocTargets(text) {
  const targets = [];
  if (/\bREADME(?:\.md)?\b/i.test(text)) targets.push('readme');
  if (/\bchange ?log\b/i.test(text)) targets.push('changelog');
  if (/\bdocstrings?\b/i.test(text)) targets.push('docstring');
  if (/\bcontributing\b/i.test(text)) targets.push('contributing');
  return targets.length ? targets : ['docs'];
}

function getPrTargets(text) {
  const targets = [];
  if (/\btitle\b/i.test(text)) targets.push('title');
  if (/\bdescription|body\b/i.test(text)) targets.push('description');
  if (/\b(?:draft|ready|wip)\b/i.test(text)) targets.push('draft');
  if (/\blabel\b/i.test(text)) targets.push('label');
  if (/\btemplate\b/i.test(text)) targets.push('template');
  return targets.length ? targets : ['details'];
}

function getTestKind(text, intents) {
  if (intents.testFailing) return 'failing';
  if (intents.testCoverage) return 'coverage';
  if (/\b(?:integration|functional|smoke)\s+tests?\b|\b(?:integration|functional|smoke) testing\b/i.test(text)) return 'integration';
  if (/\b(?:e2e|end[- ]to[- ]end)\b/i.test(text)) return 'e2e';
  if (/\bunit\s+tests?\b|\bunit testing\b/i.test(text)) return 'unit';
  return 'general';
}

function getGenericActionGroup(text) {
  const scan = String(text ?? '').toLowerCase();
  if (/\b(?:rename|renaming)\b/.test(scan)) return 'rename';
  if (/\b(?:remove|delete|dropping|drop)\b/.test(scan)) return 'remove';
  if (/\b(?:replace|swap)\b/.test(scan)) return 'replace';
  if (/\b(?:move|relocate)\b/.test(scan)) return 'move';
  if (/\b(?:extract|pull out)\b/.test(scan)) return 'extract';
  if (/\b(?:simplify|refactor|clean up)\b/.test(scan)) return 'refactor';
  if (/\b(?:separate|split)\b/.test(scan)) return 'separate';
  if (/\b(?:validate|sanitise|sanitize)\b/.test(scan)) return 'validate';
  if (/\b(?:fix|correct|repair|resolve)\b/.test(scan)) return 'fix';
  if (/\b(?:handle|guard)\b/.test(scan)) return 'handle';
  if (/\b(?:add|write|include|introduce|create)\b/.test(scan)) return 'add';
  if (/\b(?:update|change|adjust|modify)\b/.test(scan)) return 'update';
  if (/\b(?:document|explain|clarify|describe)\b/.test(scan)) return 'document';
  if (/\b(?:link|reference)\b/.test(scan)) return 'link';
  return null;
}

function extractDuplicateAnchors(text) {
  const tokens = String(text ?? '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 1 && !DUPLICATE_STOP_WORDS.has(token))
    .map((token) =>
      token.length > 3 && token.endsWith('s') && !token.endsWith('ss') ? token.slice(0, -1) : token,
    )
    .filter((token) => token.length > 1 && !DUPLICATE_STOP_WORDS.has(token));
  return [...new Set(tokens)];
}

function buildDuplicateDescriptor(original, intents, category) {
  if (!original || intents.conditional || intents.question || intents.questionOnly) return null;
  if (intents.blockedKeys && intents.blockedKeys.length) return null;

  const keys = [];
  if (intents.rebase) keys.push('git:rebase');
  if (intents.squash) keys.push('git:squash');
  if (intents.conflict) keys.push('git:conflict');
  if (intents.forcePush) keys.push('git:force-push');
  if (intents.pushRequest) keys.push('git:push');
  if (intents.amend) keys.push('git:amend');
  if (intents.cherryPick) keys.push('git:cherry-pick');
  if (intents.revert) keys.push('git:revert');
  if (intents.commitMessage) keys.push('git:commit-message');
  if (intents.gitGeneric && !keys.length) keys.push('git:generic');
  if (intents.ci) keys.push('ci');
  if (intents.lint) keys.push('lint');
  if (intents.tests) keys.push('tests');
  if (intents.docs) keys.push(`docs:${getDocTargets(original).sort().join('+')}`);
  if (intents.codeComments) keys.push('code-comments');
  if (intents.dco) keys.push('dco');
  if (intents.cla) keys.push('cla');
  if (intents.prMeta) keys.push(`pr:${getPrTargets(original).sort().join('+')}`);
  (intents.defects || []).forEach((id) => keys.push(`defect:${id}`));
  (intents.topics || []).forEach((id) => keys.push(`topic:${id}`));

  if (!keys.length) {
    const action = getGenericActionGroup(original);
    if (!action) return null;
    keys.push(`action:${action}`);
  }

  return {
    key: `${category}|${[...new Set(keys)].sort().join('|')}`,
    anchors: extractDuplicateAnchors(original).sort().join(' '),
    testKind: intents.tests ? getTestKind(original, intents) : null,
  };
}

function areDuplicateDescriptorsCompatible(first, second) {
  if (first.key !== second.key || first.anchors !== second.anchors) return false;
  if (!first.testKind || !second.testKind) return true;
  if (first.testKind === second.testKind) return true;
  return first.testKind === 'general' || second.testKind === 'general';
}

function mergeDuplicateItem(target, incoming) {
  if (PRIORITY_RANK[incoming.priority] > PRIORITY_RANK[target.priority]) {
    target.priority = incoming.priority;
    target.priorityLabel = incoming.priorityLabel;
  }

  const termIds = new Set(target.terms.map((term) => term.id));
  incoming.terms.forEach((term) => {
    if (!termIds.has(term.id)) {
      target.terms.push(term);
      termIds.add(term.id);
    }
  });

  const commandSet = new Set(target.commands);
  incoming.commands.forEach((command) => {
    if (!commandSet.has(command)) {
      target.commands.push(command);
      commandSet.add(command);
    }
  });

  const fileSet = new Set(target.files);
  incoming.files.forEach((file) => {
    if (!fileSet.has(file)) {
      target.files.push(file);
      fileSet.add(file);
    }
  });

  const stepKeys = new Set(target.steps.map((step) => step.toLowerCase()));
  incoming.steps.forEach((step) => {
    const key = step.toLowerCase();
    if (!stepKeys.has(key)) {
      target.steps.push(step);
      stepKeys.add(key);
    }
  });

  const note = 'The reviewer repeated this request in another comment; both mentions are combined here.';
  if (!target.explanation.includes(note)) {
    target.explanation = `${target.explanation} ${note}`.trim();
  }
}

function consolidateDuplicateItems(items) {
  const consolidated = [];
  const bySignature = new Map();

  items.forEach((item) => {
    if (item.constraint || !item._duplicate) {
      consolidated.push(item);
      return;
    }

    const signature = `${item._duplicate.key}::${item._duplicate.anchors}`;
    const bucket = bySignature.get(signature) || [];
    const existing = bucket.find((candidate) =>
      areDuplicateDescriptorsCompatible(candidate._duplicate, item._duplicate),
    );
    if (existing) {
      mergeDuplicateItem(existing, item);
      return;
    }

    bucket.push(item);
    bySignature.set(signature, bucket);
    consolidated.push(item);
  });

  consolidated.forEach((item) => {
    delete item._duplicate;
  });
  return consolidated;
}

export function analyzeFeedback(rawText) {
  const normalized = normalizeText(rawText);
  const segments = splitIntoSegments(normalized).flatMap((segment) => splitActionClauses(segment));
  const items = [];
  const ignored = [];
  const units = [];
  let unitIndex = 0;
  let lastConditional = null;

  segments.forEach((segment) => {
    const original = cleanOriginal(segment);
    if (!original || original.length < 3) return;

    const core = stripPoliteness(original);
    const condition = extractCondition(original);
    const discourse = {
      ...(condition || {}),
      conditional: Boolean(condition),
      revisionMarker: detectRevisionMarker(original),
    };
    const constraint = isProhibition(original) || isConstraint(original);
    const intents = detectIntents(original, core, discourse);

    if (!constraint) {
      if (!core || isPraiseOnly(original, intents) || !intents.hasActionSignal) {
        if (isPraiseOnly(original, intents) || !intents.hasActionSignal) {
          if (PRAISE_RE.test(original) || !intents.hasActionSignal) ignored.push(original);
        }
        lastConditional = null;
        return;
      }
    }

    const unit = {
      index: unitIndex,
      original,
      core,
      intents,
      constraint,
      discourse,
      attachedBranches: [],
    };
    unitIndex += 1;

    if (discourse.conditional && discourse.kind === 'otherwise' && lastConditional) {
      unit.attachedTo = lastConditional.index;
      lastConditional.attachedBranches.push(unit);
      units.push(unit);
      return;
    }

    units.push(unit);
    if (discourse.conditional && discourse.kind !== 'otherwise') {
      lastConditional = unit;
    } else if (!discourse.conditional) {
      lastConditional = null;
    }
  });

  const constraintEntries = units
    .filter((unit) => unit.constraint && unit.attachedTo == null && !unit.intents.conditional)
    .map((unit) => ({
      unit,
      keys: expandBlockedActionKeys(detectProhibitedActionDetails(unit.original, unit.intents)),
    }));

  units.forEach((unit) => {
    if (unit.constraint || unit.attachedTo != null) return;
    const positiveKeys = getPositiveRewriteKeys(unit.intents);
    if (!positiveKeys.length) return;

    const blockedKeys = new Set();
    const blockers = [];
    constraintEntries.forEach((entry) => {
      if (entry.unit.index <= unit.index) return;
      if (!positiveKeys.some((key) => entry.keys.has(key))) return;
      blockers.push(entry.unit);
      positiveKeys.forEach((key) => {
        if (entry.keys.has(key)) blockedKeys.add(key);
      });
    });
    if (!blockedKeys.size) return;

    const remainingKeys = positiveKeys.filter((key) => !blockedKeys.has(key));
    if (!remainingKeys.length && !hasNonRewriteSpecificIntent(unit.intents)) {
      unit.suppressed = true;
      blockers.forEach((blocker) => {
        if (!blocker.supersededUnits) blocker.supersededUnits = [];
        blocker.supersededUnits.push(unit);
      });
      return;
    }

    unit.intents = clearBlockedIntents(unit.intents, blockedKeys);
    unit.blockedKeys = [...blockedKeys];
    blockers.forEach((blocker) => {
      if (!blocker.supersededUnits) blocker.supersededUnits = [];
      if (!blocker.supersededUnits.includes(unit)) blocker.supersededUnits.push(unit);
    });
  });

  const context = buildDocumentContext(units);

  units.forEach((unit) => {
    if (unit.attachedTo != null || unit.suppressed) return;
    const { original, core, intents, constraint } = unit;

    if (constraint) {
      const content = buildConstraintContent(original, core, intents, {
        superseded: unit.supersededUnits,
      });
      const category = chooseCategory(intents);
      const id = `item-${hashString(original)}-${items.length}`;
      items.push({
        id,
        original,
        title: content.title,
        category,
        categoryLabel: CATEGORY_LABELS[category] || CATEGORY_LABELS.general,
        priority: 'medium',
        priorityLabel: PRIORITY_LABELS.medium,
        explanation: content.explanation,
        steps: content.steps,
        terms: [],
        commands: [],
        files: extractFiles(original),
        isActionable: true,
        constraint: true,
      });
      return;
    }

    const terms = extractTerms(original);
    const commands = extractCommands(original);
    const files = extractFiles(original);
    const category = chooseCategory(intents);
    const priority = choosePriority(original, intents);
    const title = buildTitle(core, intents, original);
    let explanation = buildExplanation(core, intents, original);
    let steps = buildSteps(core, original, intents, commands, files, context);

    const attachedNotes = [];
    const attachedSteps = [];
    (unit.attachedBranches || []).forEach((branch) => {
      const parentCondition = intents.conditionText || intents.conditionPhrase || 'the earlier condition';
      if (branch.constraint) {
        const branchBase =
          stripTrailingPunctuation(branch.discourse?.actionText || '') ||
          stripTrailingPunctuation(branch.core) ||
          stripTrailingPunctuation(branch.original);
        attachedNotes.push(
          `The reviewer also added an "otherwise" branch: when the condition "${parentCondition}" is not true, ${lowerFirst(branchBase)}.`,
        );
        attachedSteps.push(`If the condition "${parentCondition}" is not true, ${lowerFirst(branchBase)}.`);
      } else {
        const branchAction = branch.discourse?.actionText || branch.original;
        const branchCommands = extractCommands(branch.original);
        const branchFiles = extractFiles(branch.original);
        attachedNotes.push(
          `The reviewer also added an "otherwise" branch for when the condition "${parentCondition}" is not true: ${stripTrailingPunctuation(branchAction)}.`,
        );
        const branchIntents = {
          ...branch.intents,
          conditional: false,
          conditionKind: null,
          conditionText: '',
          conditionPhrase: '',
          conditionAction: '',
        };
        const branchCore = stripPoliteness(branchAction);
        const branchExplanation = buildExplanation(branchCore, branchIntents, branch.original);
        const branchSteps = buildSteps(
          branchCore,
          branchAction,
          branchIntents,
          branchCommands,
          branchFiles,
          context,
        );
        if (branchExplanation) attachedNotes.push(branchExplanation);
        attachedSteps.push(...branchSteps);
      }
    });
    if (attachedNotes.length) explanation = `${explanation} ${attachedNotes.join(' ')}`;
    if (attachedSteps.length) steps = [...steps, ...attachedSteps];
    steps = addFinalPushStep(steps, intents, context);

    if (!steps.length) {
      steps = ['Make the change described in the comment, then reply on the pull request to confirm.'];
    }

    const id = `item-${hashString(original)}-${items.length}`;
    items.push({
      id,
      original,
      title,
      category,
      categoryLabel: CATEGORY_LABELS[category] || CATEGORY_LABELS.general,
      priority,
      priorityLabel: PRIORITY_LABELS[priority],
      explanation,
      steps,
      terms: terms.map((entry) => ({ id: entry.id, term: entry.term })),
      commands,
      files,
      isActionable: true,
      _duplicate: buildDuplicateDescriptor(original, intents, category),
    });
  });

  const consolidatedItems = consolidateDuplicateItems(items);
  items.length = 0;
  items.push(...consolidatedItems);

  const glossaryMap = new Map();
  items.forEach((item) => {
    item.terms.forEach((term) => {
      if (!glossaryMap.has(term.id)) {
        const entry = GLOSSARY.find((candidate) => candidate.id === term.id);
        if (entry) glossaryMap.set(term.id, { id: entry.id, term: entry.term, meaning: entry.meaning, howTo: entry.howTo });
      }
    });
  });
  const glossary = [...glossaryMap.values()];

  const categoryCounts = {};
  const priorities = { high: 0, medium: 0, low: 0 };
  items.forEach((item) => {
    categoryCounts[item.category] = (categoryCounts[item.category] || 0) + 1;
    priorities[item.priority] += 1;
  });

  const themes = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 3)
    .map(([category]) => CATEGORY_THEMES[category] || category);

  let plainSummary;
  if (items.length === 0) {
    plainSummary = ignored.length
      ? 'No action needed — the feedback is positive or informational. You are all set!'
      : 'No actionable requests were found. Paste the reviewer comments and I will pull out the next steps.';
  } else {
    const countText = `${items.length} request${items.length === 1 ? '' : 's'} to address`;
    const urgentText = priorities.high > 0 ? `, including ${priorities.high} marked as must-fix` : '';
    const themeText = themes.length ? ` Main areas: ${joinParts(themes)}.` : '';
    const firstUrgent = items.find((item) => item.priority === 'high');
    const first = firstUrgent || items[0];
    plainSummary = `${capitalize(countText)}${urgentText}.${themeText} Start with “${first.title}”.`;
  }

  return {
    items,
    glossary,
    summary: {
      total: items.length,
      actionableCount: items.length,
      ignoredCount: ignored.length,
      priorities,
      categoryCounts,
      themes,
      plainSummary,
    },
  };
}

export { CATEGORY_LABELS, PRIORITY_LABELS };
