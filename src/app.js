import { analyzeFeedback, escapeHtml } from './analyzer.js';

const STORAGE_INPUT = 'plainpr.input.v1';
const STORAGE_PROGRESS = 'plainpr.progress.v1';

const SAMPLES = [
  {
    label: 'Git workflow',
    text: `Thanks for the PR! A few things before we can merge:

Please rebase your branch onto the latest main — there's a merge conflict in \`src/utils/format.js\`.
Also squash your commits into one and force-push with \`--force-with-lease\`.
The CI checks are failing on lint; please run \`npm run lint\` and fix the issues.
Could you also add a unit test for the empty-input edge case?`,
  },
  {
    label: 'Code style',
    text: `Could you rename \`getData\` to \`fetchUserData\`? The name doesn't explain what it returns.
Nit: use snake_case for this file to match the rest of the project.
Please add a docstring to \`parse_config\` explaining the arguments.
Also remove the dead code in lines 42-50.`,
  },
  {
    label: 'Tests & docs',
    text: `We need tests for this new behavior, especially the regression case mentioned in the issue. Please make sure coverage doesn't drop below 80%.
The README still says the old CLI flag, so update the docs.
Also add a changelog entry under "Unreleased".`,
  },
  {
    label: 'PR housekeeping',
    text: `LGTM once the DCO sign-off is added. Please also mark the draft PR as ready for review and update the PR title to follow conventional commits.`,
  },
];

const FILTER_LABELS = { all: 'All', todo: 'To do', done: 'Done' };

const els = {
  input: document.getElementById('feedback-input'),
  error: document.getElementById('input-error'),
  analyze: document.getElementById('analyze-btn'),
  clear: document.getElementById('clear-btn'),
  samples: document.getElementById('sample-chips'),
  emptyState: document.getElementById('empty-state'),
  resultsContent: document.getElementById('results-content'),
  summaryText: document.getElementById('summary-text'),
  ignoredNote: document.getElementById('ignored-note'),
  statRequests: document.getElementById('stat-requests'),
  statDone: document.getElementById('stat-done'),
  statUrgent: document.getElementById('stat-urgent'),
  statTerms: document.getElementById('stat-terms'),
  progressLabel: document.getElementById('progress-label'),
  progressPercent: document.getElementById('progress-percent'),
  progressTrack: document.getElementById('progress-track'),
  progressFill: document.getElementById('progress-fill'),
  copyBtn: document.getElementById('copy-btn'),
  resetBtn: document.getElementById('reset-btn'),
  filters: document.querySelector('.filters'),
  checklist: document.getElementById('checklist'),
  checklistEmpty: document.getElementById('checklist-empty'),
  detailsSection: document.getElementById('details-section'),
  cards: document.getElementById('cards'),
  glossarySection: document.getElementById('glossary-section'),
  glossaryGrid: document.getElementById('glossary-grid'),
  toast: document.getElementById('toast'),
};

const AI_CLIENT_TIMEOUT_MS = 22000;

let currentResult = null;
let currentFilter = 'all';
let checked = loadProgress();
let toastTimer = null;
let resultVersion = 0;
const aiState = new Map();

function readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    /* storage may be unavailable in private mode */
  }
}

function loadProgress() {
  const raw = readStorage(STORAGE_PROGRESS);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const clean = {};
    Object.entries(parsed).forEach(([key, value]) => {
      if (value === true) clean[key] = true;
    });
    return clean;
  } catch {
    return {};
  }
}

function saveProgress() {
  writeStorage(STORAGE_PROGRESS, JSON.stringify(checked));
}

function formatInline(text) {
  return escapeHtml(text).replace(/`([^`]+)`/g, '<code>$1</code>');
}

function isDone(id) {
  return checked[id] === true;
}

function setDone(id, done) {
  if (done) checked[id] = true;
  else delete checked[id];
  saveProgress();
  syncItemState(id);
  if (currentFilter !== 'all') renderChecklist();
  updateProgressUI();
}

function syncItemState(id) {
  const done = isDone(id);
  document.querySelectorAll(`input[data-check-id="${id}"]`).forEach((input) => {
    input.checked = done;
  });
  document.querySelectorAll(`[data-item-id="${id}"]`).forEach((element) => {
    element.classList.toggle('is-done', done);
    const badge = element.querySelector('[data-done-badge]');
    if (badge) badge.hidden = !done;
  });
}

function showToast(message) {
  if (!els.toast) return;
  els.toast.textContent = message;
  els.toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    els.toast.classList.remove('is-visible');
  }, 2400);
}

function showError(message) {
  els.error.textContent = message;
  els.error.hidden = false;
  els.input.setAttribute('aria-invalid', 'true');
}

function hideError() {
  els.error.textContent = '';
  els.error.hidden = true;
  els.input.removeAttribute('aria-invalid');
}

function buildSamples() {
  SAMPLES.forEach((sample, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'sample-chip';
    button.textContent = sample.label;
    button.addEventListener('click', () => {
      els.input.value = sample.text;
      hideError();
      writeStorage(STORAGE_INPUT, sample.text);
      analyzeFeedbackText();
      els.input.focus({ preventScroll: true });
    });
    els.samples.appendChild(button);
  });
}

function updateFilterButtons() {
  document.querySelectorAll('.filter-btn').forEach((button) => {
    const active = button.dataset.filter === currentFilter;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function updateProgressUI() {
  if (!currentResult) return;
  const items = currentResult.items;
  const total = items.length;
  const done = items.filter((item) => isDone(item.id)).length;
  const percent = total ? Math.round((done / total) * 100) : 0;

  els.statRequests.textContent = String(total);
  els.statDone.textContent = String(done);
  els.statUrgent.textContent = String(currentResult.summary.priorities.high);
  els.statTerms.textContent = String(currentResult.glossary.length);

  els.progressLabel.textContent = total ? `${done} of ${total} complete` : 'Nothing to complete';
  els.progressPercent.textContent = `${percent}%`;
  els.progressFill.style.width = `${percent}%`;
  els.progressTrack.setAttribute('aria-valuenow', String(percent));

  const counts = { all: total, todo: total - done, done };
  document.querySelectorAll('.filter-btn').forEach((button) => {
    const filter = button.dataset.filter;
    button.textContent = `${FILTER_LABELS[filter]} (${counts[filter] ?? 0})`;
  });
}

function renderChecklist() {
  if (!currentResult) return;
  const items = currentResult.items;
  const visible = items.filter((item) => {
    if (currentFilter === 'todo') return !isDone(item.id);
    if (currentFilter === 'done') return isDone(item.id);
    return true;
  });

  els.checklist.innerHTML = visible
    .map((item) => {
      const done = isDone(item.id);
      return `
        <li class="check-row${done ? ' is-done' : ''}" data-item-id="${item.id}">
          <label class="check-label">
            <input
              type="checkbox"
              class="check-input"
              data-check-id="${item.id}"
              ${done ? 'checked' : ''}
              aria-label="Mark done: ${escapeHtml(item.title)}"
            />
            <span class="check-text">${formatInline(item.title)}</span>
          </label>
          <span class="check-meta">
            <span class="pill pill-cat" data-category="${item.category}">${escapeHtml(item.categoryLabel)}</span>
            <span class="pill pill-prio-${item.priority}">${escapeHtml(item.priorityLabel)}</span>
          </span>
          <a class="check-jump" href="#${item.id}" aria-label="Jump to details for: ${escapeHtml(item.title)}">Details</a>
        </li>`;
    })
    .join('');

  els.checklist.hidden = visible.length === 0;

  if (visible.length === 0) {
    let message;
    if (items.length === 0) {
      message = 'No action needed — there is nothing to tick off.';
    } else if (currentFilter === 'todo') {
      message = 'Nothing left to do here — nice work!';
    } else if (currentFilter === 'done') {
      message = 'Nothing marked done yet. Tick a request above when it is finished.';
    } else {
      message = 'Nothing to show right now.';
    }
    els.checklistEmpty.textContent = message;
    els.checklistEmpty.hidden = false;
  } else {
    els.checklistEmpty.hidden = true;
  }
}

function renderCards() {
  if (!currentResult) return;
  els.cards.innerHTML = currentResult.items
    .map((item, index) => {
      const done = isDone(item.id);
      const termsHtml = item.terms.length
        ? `<div class="term-row">
             <span class="micro-label">Words explained</span>
             ${item.terms
               .map((term) => `<a class="term-chip" href="#term-${term.id}">${escapeHtml(term.term)}</a>`)
               .join('')}
           </div>`
        : '';
      return `
        <article class="feedback-card${done ? ' is-done' : ''}" id="${item.id}" data-item-id="${item.id}" data-category="${item.category}">
          <header class="card-head">
            <span class="card-index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
            <div class="card-title-wrap">
              <div class="card-badges">
                <span class="badge badge-cat" data-category="${item.category}">${escapeHtml(item.categoryLabel)}</span>
                <span class="badge badge-prio-${item.priority}">${escapeHtml(item.priorityLabel)}</span>
                <span class="badge badge-done" data-done-badge ${done ? '' : 'hidden'}>Done</span>
              </div>
              <h4 class="card-title">${formatInline(item.title)}</h4>
            </div>
            <label class="card-check" title="Mark as done">
              <input
                type="checkbox"
                data-check-id="${item.id}"
                ${done ? 'checked' : ''}
                aria-label="Mark done: ${escapeHtml(item.title)}"
              />
            </label>
          </header>

          <blockquote class="reviewer-quote">
            <span>Reviewer wrote</span>
            <p>${formatInline(item.original)}</p>
          </blockquote>

          <div class="plain-box">
            <span class="micro-label">In plain English</span>
            <p>${formatInline(item.explanation)}</p>
          </div>

          <div class="steps">
            <span class="micro-label">Do this</span>
            <ol>
              ${item.steps.map((step) => `<li>${formatInline(step)}</li>`).join('')}
            </ol>
          </div>

          ${termsHtml}

          <div class="ai-section" data-ai-section>
            <button
              type="button"
              class="btn btn-secondary btn-small ai-button"
              data-ai-action="${escapeHtml(item.id)}"
            >
              Explain further with Gemini
            </button>
            <p class="ai-notice">
              Optional AI: sends only this card's reviewer feedback and PlainPR explanation to Google Gemini.
              It requires an internet connection. AI output is additional guidance, not definitive reviewer
              instructions.
            </p>
            <div class="ai-status" data-ai-status role="status" aria-live="polite" hidden></div>
            <div class="ai-result" data-ai-result hidden></div>
          </div>
        </article>`;
    })
    .join('');
}

function findCard(itemId) {
  return (
    Array.from(els.cards.querySelectorAll('.feedback-card')).find(
      (card) => card.dataset.itemId === itemId,
    ) || null
  );
}

function appendAiBlock(container, title, text) {
  const heading = document.createElement('h5');
  heading.textContent = title;
  const paragraph = document.createElement('p');
  paragraph.textContent = text;
  container.append(heading, paragraph);
}

function renderAiResult(container, data) {
  container.replaceChildren();

  const head = document.createElement('div');
  head.className = 'ai-result-head';
  const badge = document.createElement('span');
  badge.className = 'ai-badge';
  badge.textContent = 'AI-generated · Additional guidance';
  head.appendChild(badge);

  const disclaimer = document.createElement('p');
  disclaimer.className = 'ai-disclaimer';
  disclaimer.textContent =
    'This is extra AI-generated guidance, not definitive reviewer instructions. Always follow the reviewer and the project documentation.';

  appendAiBlock(container, 'Beginner-friendly explanation', data.explanation);
  appendAiBlock(container, 'Practical example', data.example);

  const stepsHeading = document.createElement('h5');
  stepsHeading.textContent = 'Suggested next steps';
  const stepsList = document.createElement('ol');
  data.nextSteps.forEach((step) => {
    const li = document.createElement('li');
    li.textContent = step;
    stepsList.appendChild(li);
  });
  container.prepend(head, disclaimer);
  container.append(stepsHeading, stepsList);
}

function updateAiSection(itemId) {
  const card = findCard(itemId);
  if (!card) return;

  const button = card.querySelector('[data-ai-action]');
  const status = card.querySelector('[data-ai-status]');
  const result = card.querySelector('[data-ai-result]');
  if (!button || !status || !result) return;

  const state = aiState.get(itemId) || { status: 'idle' };
  button.disabled = state.status === 'loading';

  if (state.status === 'loading') {
    button.textContent = 'Asking Gemini…';
    status.hidden = false;
    status.className = 'ai-status is-loading';
    status.textContent = 'Sending this card to Gemini and waiting for a response…';
    result.hidden = true;
    result.replaceChildren();
    return;
  }

  if (state.status === 'success') {
    button.textContent = 'Ask Gemini again';
    status.hidden = true;
    status.className = 'ai-status';
    status.textContent = '';
    renderAiResult(result, state.data);
    result.hidden = false;
    return;
  }

  if (state.status === 'error') {
    button.textContent = 'Try Gemini again';
    status.hidden = false;
    status.className = 'ai-status is-error';
    status.textContent = state.message;
    result.hidden = true;
    result.replaceChildren();
    return;
  }

  button.textContent = 'Explain further with Gemini';
  status.hidden = true;
  status.className = 'ai-status';
  status.textContent = '';
  result.hidden = true;
  result.replaceChildren();
}

function markAiError(itemId, message, version, resultRef) {
  if (version !== resultVersion || currentResult !== resultRef) return;
  aiState.set(itemId, { status: 'error', message });
  updateAiSection(itemId);
}

async function requestGeminiExplanation(item) {
  const existing = aiState.get(item.id);
  if (existing && existing.status === 'loading') return;

  const version = resultVersion;
  const resultRef = currentResult;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), AI_CLIENT_TIMEOUT_MS);

  aiState.set(item.id, { status: 'loading' });
  updateAiSection(item.id);

  try {
    let response;
    try {
      response = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          feedback: item.original,
          explanation: item.explanation,
        }),
        signal: controller.signal,
      });
    } catch (error) {
      const message =
        error && error.name === 'AbortError'
          ? 'Gemini took too long to respond. Please try again.'
          : 'Could not reach the local PlainPR server. Make sure it is running and try again.';
      markAiError(item.id, message, version, resultRef);
      return;
    }

    if (version !== resultVersion || currentResult !== resultRef) return;

    let data = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (version !== resultVersion || currentResult !== resultRef) return;

    if (!response.ok) {
      const message =
        data && data.error && typeof data.error.message === 'string'
          ? data.error.message
          : 'Gemini could not add an explanation right now. Please try again.';
      markAiError(item.id, message, version, resultRef);
      return;
    }

    const validResult =
      data &&
      typeof data.explanation === 'string' &&
      data.explanation.trim() &&
      typeof data.example === 'string' &&
      data.example.trim() &&
      Array.isArray(data.nextSteps) &&
      data.nextSteps.length > 0 &&
      data.nextSteps.every((step) => typeof step === 'string' && step.trim());

    if (!validResult) {
      markAiError(
        item.id,
        'Gemini returned an unexpected response. Please try again.',
        version,
        resultRef,
      );
      return;
    }

    aiState.set(item.id, {
      status: 'success',
      data: {
        explanation: data.explanation.trim(),
        example: data.example.trim(),
        nextSteps: data.nextSteps.map((step) => step.trim()),
      },
    });
    updateAiSection(item.id);
  } finally {
    window.clearTimeout(timer);
  }
}

function renderGlossary() {
  if (!currentResult) return;
  const glossary = currentResult.glossary;
  els.glossarySection.hidden = glossary.length === 0;
  els.glossaryGrid.innerHTML = glossary
    .map(
      (entry) => `
        <article class="glossary-card" id="term-${entry.id}">
          <h4>${escapeHtml(entry.term)}</h4>
          <p>${formatInline(entry.meaning)}</p>
          <div class="glossary-how"><strong>How to do it:</strong> ${formatInline(entry.howTo)}</div>
        </article>`,
    )
    .join('');
}

function renderResult() {
  const result = currentResult;
  els.emptyState.hidden = true;
  els.resultsContent.hidden = false;

  els.summaryText.textContent = result.summary.plainSummary;
  if (result.summary.ignoredCount > 0) {
    els.ignoredNote.textContent = `Skipped ${result.summary.ignoredCount} positive or informational comment${
      result.summary.ignoredCount === 1 ? '' : 's'
    }`;
    els.ignoredNote.hidden = false;
  } else {
    els.ignoredNote.hidden = true;
  }

  els.detailsSection.hidden = result.items.length === 0;
  els.filters.hidden = result.items.length === 0;

  renderChecklist();
  renderCards();
  renderGlossary();
  updateFilterButtons();
  updateProgressUI();
}

function analyzeFeedbackText({ fromLoad = false } = {}) {
  const text = els.input.value;
  if (!text.trim()) {
    if (fromLoad) return;
    showError('Paste some reviewer feedback first.');
    els.input.focus();
    return;
  }

  hideError();
  resultVersion += 1;
  aiState.clear();
  currentResult = analyzeFeedback(text);
  currentFilter = 'all';
  renderResult();
  writeStorage(STORAGE_INPUT, text);

  if (!fromLoad && window.matchMedia('(max-width: 1080px)').matches) {
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function buildMarkdown() {
  if (!currentResult) return '';
  const { summary, items, glossary } = currentResult;
  const lines = ['# PR feedback checklist', '', `> ${summary.plainSummary}`, ''];

  items.forEach((item) => {
    const box = isDone(item.id) ? 'x' : ' ';
    lines.push(`- [${box}] **${item.title}** _(${item.categoryLabel} · ${item.priorityLabel})_`);
  });

  if (items.length) {
    lines.push('', '## How to address each request', '');
    items.forEach((item, index) => {
      lines.push(
        `### ${index + 1}. ${item.title}`,
        '',
        `**Reviewer wrote:** ${item.original}`,
        '',
        `**In plain English:** ${item.explanation}`,
        '',
        '**Steps:**',
      );
      item.steps.forEach((step, stepIndex) => {
        lines.push(`${stepIndex + 1}. ${step}`);
      });
      lines.push('');
    });
  }

  if (glossary.length) {
    lines.push('## Jargon explained', '');
    glossary.forEach((entry) => {
      lines.push(`- **${entry.term}:** ${entry.meaning} _How to do it:_ ${entry.howTo}`);
    });
    lines.push('');
  }

  return lines.join('\n').trimEnd() + '\n';
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  textarea.remove();
  if (!ok) throw new Error('Copy failed');
}

function clearAll() {
  resultVersion += 1;
  aiState.clear();
  currentResult = null;
  currentFilter = 'all';
  els.input.value = '';
  writeStorage(STORAGE_INPUT, null);
  hideError();
  els.resultsContent.hidden = true;
  els.emptyState.hidden = false;
  els.cards.innerHTML = '';
  els.checklist.innerHTML = '';
  els.glossaryGrid.innerHTML = '';
  updateFilterButtons();
  els.input.focus();
}

function resetProgress() {
  if (!currentResult) return;
  currentResult.items.forEach((item) => {
    delete checked[item.id];
  });
  saveProgress();
  currentResult.items.forEach((item) => syncItemState(item.id));
  renderChecklist();
  updateProgressUI();
  showToast('Progress reset');
}

function init() {
  buildSamples();

  els.analyze.addEventListener('click', () => analyzeFeedbackText());
  els.clear.addEventListener('click', clearAll);
  els.resetBtn.addEventListener('click', resetProgress);
  els.copyBtn.addEventListener('click', async () => {
    if (!currentResult) return;
    try {
      await copyText(buildMarkdown());
      showToast('Checklist copied as Markdown');
    } catch {
      showToast('Could not copy automatically — select the text and copy manually.');
    }
  });

  els.input.addEventListener('input', () => {
    if (els.input.value.trim()) hideError();
    writeStorage(STORAGE_INPUT, els.input.value);
  });

  els.input.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      analyzeFeedbackText();
    }
  });

  els.resultsContent.addEventListener('change', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    const id = target.dataset.checkId;
    if (!id) return;
    setDone(id, target.checked);
  });

  els.filters.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) return;
    const filter = target.dataset.filter;
    if (!filter) return;
    currentFilter = filter;
    updateFilterButtons();
    renderChecklist();
  });

  els.cards.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const button = target.closest('[data-ai-action]');
    if (!button || !currentResult) return;
    const item = currentResult.items.find((entry) => entry.id === button.dataset.aiAction);
    if (!item) return;
    requestGeminiExplanation(item);
  });

  const savedInput = readStorage(STORAGE_INPUT);
  if (savedInput && savedInput.trim()) {
    els.input.value = savedInput;
    analyzeFeedbackText({ fromLoad: true });
  }
}

init();
