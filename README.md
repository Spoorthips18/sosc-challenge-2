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

PlainPR is a small web app for beginner contributors. Paste reviewer comments from GitHub, GitLab, or a review email, and PlainPR breaks the feedback into individual requests with:

- A clear title and the original reviewer quote.
- A plain-language explanation of what the comment means.
- Numbered, practical steps for handling the request.
- A category and priority, such as **Must fix**, **Should do**, or **Nice to have**.
- A glossary for technical terms, including Git, testing, CI, code quality, and common defect terminology.

The core analyzer is **rule-based**. It uses deterministic text patterns and rules in `src/analyzer.js` and makes no network requests. This keeps the main tool **private, offline, and reproducible**: the same input produces the same result without an account, API key, or internet connection.

PlainPR also includes an **optional Gemini bonus feature**. Each feedback card has an **Explain further with Gemini** button. Only when the user explicitly clicks that button, the browser sends that card's reviewer feedback and rule-based explanation to the local PlainPR server, which sends them to Google's Gemini API. Gemini returns additional beginner-friendly explanation, a practical example, and suggested next steps inside the same card. AI output is clearly labeled as additional guidance, not definitive reviewer instructions. It does not replace the rule-based explanation or checklist.

The optional feature never runs automatically. The application works normally offline and without a Gemini API key.

Major implemented features include:

- Splitting feedback into actionable requests while ignoring praise and small talk.
- Recognizing Git workflow, CI/lint, testing, documentation, code-comment, code-quality, process, and defect feedback.
- Distinguishing actionable requests from genuine questions.
- Handling conditional instructions, prohibitions, and later corrections or contradictory requests.
- Conservative duplicate-request consolidation without merging genuinely different requests.
- A checklist with filters, automatic progress saving in the browser, and Markdown export.
- Built-in sample feedback and a glossary generated from the detected terms.
- Optional per-card Gemini explanations with loading, success, retryable error, timeout, and rate-limit messages.

## How to Run It

### Prerequisites

You need:

- **Node.js 18 or newer** (which includes `npm`).
- **Git** only if you want to clone the repository. You can also download the repository as a ZIP file.
- A modern web browser such as Chrome, Firefox, Edge, or Safari.
- For the optional Gemini feature only: an internet connection and your own Gemini API key. The offline rule-based app does not need either.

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

### 2. Optional: configure Gemini assistance

You can skip this step to use the offline rule-based app. To enable the optional **Explain further with Gemini** button, create a local `.env` file from the safe template:

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

On macOS or Linux:

```bash
cp .env.example .env
```

Open `.env` in a text editor and replace `your_gemini_api_key_here` with your own Gemini API key. Never commit `.env`; it is ignored by Git. The template also shows the optional `GEMINI_MODEL` setting. The default model is `gemini-3.5-flash-lite`, and `GEMINI_MODEL` can be changed to another supported model code.

Automated tests mock Gemini and do not use a real API key. The live Gemini API integration has **not** been verified by the automated suite; manual verification with your own key and internet connection is required.

### 3. Start the app

The project has no third-party dependencies, so no package installation is needed. Start the local server:

```bash
npm start
```

The server binds to the local loopback address `127.0.0.1` by default. You should see:

```text
PlainPR is running at http://localhost:5173
```

### 4. Open it in your browser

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

### 5. Use PlainPR

1. Paste reviewer comments into the **Reviewer comments** box, or click one of the **Try an example** buttons.
2. Click **Explain my feedback**, or press `Ctrl+Enter` (`Cmd+Enter` on macOS).
3. Read the plain-language summary at the top.
4. Use the checklist to tick off requests as you complete them. The progress is saved in your browser.
5. Open the detail cards to read the original comment, plain-English explanation, numbered steps, and related terms.
6. Use the glossary section to review technical terms in more detail.
7. Use **All**, **To do**, and **Done** to filter the checklist.
8. Use **Copy as Markdown** to copy the checklist and guidance, **Reset progress** to clear checklist ticks, or **Clear** to empty the input and results.
9. For optional extra help, click **Explain further with Gemini** on one feedback card. The notice on the card explains that only that card's reviewer feedback and rule-based explanation will be sent to Google Gemini and that internet is required. The result appears below the existing rule-based guidance and is labeled as AI-generated additional guidance.

Your pasted comments, checklist progress, and rule-based analysis stay in your browser's local storage and local server. Nothing is sent to Google unless you explicitly click **Explain further with Gemini** on a card. AI results are not saved and are cleared when you run a new analysis or clear the input.

## Running the Automated Tests

The automated tests use Node's built-in test runner and do not need extra packages. From the project folder, run:

```bash
npm test
```

The current suite contains **52 tests**, and all **52 pass**:

- `tests/analyzer.test.js`: 37 existing tests covering feedback splitting, Git and CI guidance, code-quality and defect explanations, conditionals and contradictions, question handling, priority classification, duplicate consolidation, and coordinated-clause splitting.
- `tests/server.test.js`: 15 tests covering the static file allowlist, secret/traversal path protection, the `/api/explain` endpoint, mocked Gemini requests, invalid payloads, missing configuration, API failures, rate limits, timeouts, concurrency, and cross-origin protection. These tests use fake credentials and mocked network responses only.

## Known Limitations

- PlainPR is a rule-based assistant, not a full language-understanding system. Very unusual wording, mixed-language comments, or previously unseen request types may be missed, grouped together, or given more general guidance.
- Duplicate consolidation is intentionally conservative. Strongly reworded duplicates may remain separate to avoid merging genuinely different requests.
- Same-family and shared-object instructions may stay grouped, so some compound comments may appear as one item rather than several.
- Explanations and steps are general guidance. Always follow the project's own contribution guide, commands, and reviewer instructions.
- The tool is designed around English feedback and common GitHub/GitLab workflows.
- Progress and pasted text are stored only in the current browser and device. There are no accounts, cloud sync, or collaboration features.
- PlainPR runs locally through a small Node.js server and binds to loopback only; it is not a hosted multi-user service.
- The optional Gemini feature requires a valid `GEMINI_API_KEY`, an internet connection, and an explicitly clicked button. It is limited to local request validation, a 15-second upstream timeout, a 16 KB request body limit, a 256 KB upstream response limit, and two concurrent Gemini requests.
- AI-generated explanations can be incomplete or wrong. They are additional guidance, not definitive reviewer instructions, and should always be checked against the reviewer's comment and the project documentation.
- Automated tests mock Gemini responses and do not prove the live Gemini API works with a real key. Live verification remains a manual step.

## Bonus Challenge — Gemini AI Integration

PlainPR includes an optional AI-powered feature called
**Explain further with Gemini**. It helps beginner contributors
understand complex technical feedback through additional
explanations, practical examples, and suggested next steps.

The existing rule-based analyzer continues to work offline
without an AI API or internet connection.

### AI Feature Screenshot

![Gemini AI explanation in PlainPR](<Screenshot 2026-12-28 224909.png>)

### AI Model

- Provider: Google Gemini API
- Model: Gemini 3.5 Flash-Lite
- Model ID: `gemini-3.5-flash-lite`

### How to Set Up the Gemini API

1. Visit [Google AI Studio](https://aistudio.google.com/apikey).
2. Sign in with your Google account and create an API key.
3. Open the PlainPR project folder.
4. Copy `.env.example` to a new file named `.env`.
5. Add your API key:

   ```env
   GEMINI_API_KEY=your_api_key_here
   GEMINI_MODEL=gemini-3.5-flash-lite
   ```

6. Start the application:

   ```bash
   npm start
   ```

7. Open http://localhost:5173 in your browser.

### How to Use the AI Feature

1. Paste pull request reviewer feedback.
2. Click **Explain my feedback**.
3. Scroll to an individual feedback card.
4. Click **Explain further with Gemini**.
5. Read the additional explanation, practical example,
   and suggested next steps.

### Privacy and Security

- The main rule-based analysis works entirely offline.
- Gemini is called only when the user explicitly requests it.
- Only the selected feedback and its explanation are sent
  to Google's Gemini API.
- API requests are handled by the Node.js backend.
- API keys are stored in `.env` and excluded from Git.
- AI-generated responses are additional guidance and may
  contain inaccuracies.

### Automated Testing

Run the automated tests using:

```bash
npm test
```

The test suite contains 52 tests, including 37 existing
analyzer tests and 15 additional server and security tests.
Gemini API responses are mocked during automated testing.