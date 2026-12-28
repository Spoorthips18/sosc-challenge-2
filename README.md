# PlainPR

PlainPR turns confusing pull request (PR) review comments into plain-English explanations, exact steps, and a checklist that beginner open-source contributors can follow.

## The Problem

Open-source projects often use short technical comments such as "rebase onto main", "squash your commits", "this handler is not idempotent", or "add a regression test". Experienced contributors understand this shorthand, but beginners may not know:

- What the reviewer is asking them to change.
- Which words are Git terms, code-quality terms, or testing terms.
- Which commands to run and in what order.
- Whether a comment is a required fix, an optional suggestion, a question, or a restriction.
- How to track several requests without missing one.

Searching for each term separately is slow and can make feedback feel harder than it is. PlainPR puts the explanation and next steps in one place.

## Our Tool

PlainPR is a small, offline web app for beginner contributors. Paste reviewer comments from GitHub, GitLab, or a review email, and PlainPR breaks the feedback into individual requests with:

- A clear title and the original reviewer quote.
- A plain-language explanation of what the comment means.
- Numbered, practical steps for handling the request.
- A category and priority, such as **Must fix**, **Should do**, or **Nice to have**.
- A glossary for technical terms, including Git, testing, CI, code quality, and common defect terminology.

PlainPR is **rule-based**. Its analyzer uses deterministic text patterns and rules in `src/analyzer.js`; it does not call an AI service or send comments to a server. This keeps the tool **private, offline, and reproducible**: the same input produces the same result without an account, API key, or internet connection.

Major implemented features include:

- Splitting feedback into actionable requests while ignoring praise and small talk.
- Recognizing Git workflow, CI/lint, testing, documentation, code-comment, code-quality, process, and defect feedback.
- Distinguishing actionable requests from genuine questions.
- Handling conditional instructions, prohibitions, and later corrections or contradictory requests.
- Conservative duplicate-request consolidation without merging genuinely different requests.
- A checklist with filters, automatic progress saving in the browser, and Markdown export.
- Built-in sample feedback and a glossary generated from the detected terms.

## How to Run It

### Prerequisites

You need:

- **Node.js 18 or newer** (which includes `npm`).
- **Git** only if you want to clone the repository. You can also download the repository as a ZIP file.
- A modern web browser such as Chrome, Firefox, Edge, or Safari.

Check your installation in a terminal:

```bash
node --version
npm --version
```

### 1. Download or clone the project

If you use Git, clone the repository and enter its folder:

```bash
git clone <YOUR-REPOSITORY-URL>
cd sosc-challenge-2
```

Replace `<YOUR-REPOSITORY-URL>` with the final GitHub repository URL. If your folder has a different name, use that name instead of `sosc-challenge-2`.

If you downloaded a ZIP file instead, extract it and open a terminal inside the extracted project folder.

### 2. Start the app

The project has no third-party dependencies, so no package installation is needed. Start the local server:

```bash
npm start
```

You should see:

```text
PlainPR is running at http://localhost:5173
```

### 3. Open it in your browser

Open [http://localhost:5173](http://localhost:5173) in your browser. Keep the terminal window open while using the app. Press `Ctrl+C` in the terminal to stop the server.

If port `5173` is already in use, you can choose another port. For example, on Windows PowerShell:

```powershell
$env:PORT=3000; npm start
```

On macOS or Linux:

```bash
PORT=3000 npm start
```

Then open `http://localhost:3000`.

### 4. Use PlainPR

1. Paste reviewer comments into the **Reviewer comments** box, or click one of the **Try an example** buttons.
2. Click **Explain my feedback**, or press `Ctrl+Enter` (`Cmd+Enter` on macOS).
3. Read the plain-language summary at the top.
4. Use the checklist to tick off requests as you complete them. The progress is saved in your browser.
5. Open the detail cards to read the original comment, plain-English explanation, numbered steps, and related terms.
6. Use the glossary section to review technical terms in more detail.
7. Use **All**, **To do**, and **Done** to filter the checklist.
8. Use **Copy as Markdown** to copy the checklist and guidance, **Reset progress** to clear checklist ticks, or **Clear** to empty the input and results.

Your pasted comments and checklist progress stay in your browser's local storage. Nothing is uploaded.

## Running the Automated Tests

The automated tests use Node's built-in test runner and do not need extra packages. From the project folder, run:

```bash
npm test
```

The current test suite contains **37 tests** in `tests/analyzer.test.js`, and all **37 pass**. The tests cover feedback splitting, Git and CI guidance, code-quality and defect explanations, conditionals and contradictions, question handling, priority classification, duplicate consolidation, and coordinated-clause splitting.

## Known Limitations

- PlainPR is a rule-based assistant, not a full language-understanding system. Very unusual wording, mixed-language comments, or previously unseen request types may be missed, grouped together, or given more general guidance.
- Duplicate consolidation is intentionally conservative. Strongly reworded duplicates may remain separate to avoid merging genuinely different requests.
- Same-family and shared-object instructions may stay grouped, so some compound comments may appear as one item rather than several.
- Explanations and steps are general guidance. Always follow the project's own contribution guide, commands, and reviewer instructions.
- The tool is designed around English feedback and common GitHub/GitLab workflows.
- Progress and pasted text are stored only in the current browser and device. There are no accounts, cloud sync, or collaboration features.
- PlainPR runs locally through a small Node.js server; it is not a hosted multi-user service.
