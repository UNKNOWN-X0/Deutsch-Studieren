const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createPage } = require("./helpers.cjs");

const json = (body) => ({ ok: true, json: async () => body });
const translation = (translatedText) => json({ responseData: { translatedText } });
const httpError = (status, body) => ({ ...json(body), ok: false, status });

function onlinePage({ related = () => json([]), translate }) {
  const page = createPage({ words: [], fetch: async (url) => {
    const { hostname, searchParams } = new URL(url);
    if (hostname === "api.datamuse.com") return related(searchParams.get("ml"));
    if (hostname === "api.mymemory.translated.net") return translate(searchParams.get("q"));
    throw new Error(`Unexpected URL: ${url}`);
  } });
  page.select("source-select", "online");
  page.el("topic-input").value = " Garden ";
  return page;
}

test("online vocabulary loads the topic and related translated words", async () => {
  const queries = [];
  const page = onlinePage({
    related(topic) {
      queries.push(topic);
      return json([{ word: "flower" }]);
    },
    translate: (term) => translation({ garden: "Garten", flower: "Blume" }[term]),
  });
  await page.start();
  assert.deepEqual(queries, ["garden"]);
  assert.match(page.visibleText(), /loaded 2 words/i);
  assert.equal(page.el("prompt").textContent, "Garten");
  page.answer("garden");
  assert.equal(page.el("correct-count").textContent, "1");
  page.runTimers();
  assert.equal(page.el("prompt").textContent, "Blume");
});

test("an empty related list can still practise the translated topic itself", async () => {
  const page = onlinePage({ translate: () => translation("Garten") });
  await page.start();
  assert.match(page.visibleText(), /loaded 1 words?\b/i);
  assert.equal(page.el("prompt").textContent, "Garten");
});

test("an HTTP error finding related words falls back to translating the topic", async () => {
  const terms = [];
  const page = onlinePage({
    related: () => httpError(503, [{ word: "flower" }]),
    translate(term) { terms.push(term); return translation("Garten"); },
  });
  await page.start();
  assert.deepEqual(terms, ["garden"]);
  assert.equal(page.el("prompt").textContent, "Garten");
});

for (const [label, translate] of [
  ["empty translation", () => translation("")],
  ["translation HTTP error", () => httpError(503, { responseData: { translatedText: "Garten" } })],
  ["rejected translation fetch", async () => { throw new Error("Offline"); }],
  ["quota reply with no translated text", () => json({
    responseStatus: 429, quotaFinished: true, responseDetails: "Daily quota reached",
    responseData: { translatedText: "" },
  })],
]) {
  test(`${label} ends the load without creating a practice question`, async () => {
    const terms = [];
    const page = onlinePage({ translate(term) { terms.push(term); return translate(term); } });
    await page.start();
    assert.deepEqual(terms, ["garden"]);
    assert.equal(page.el("prompt").textContent, "");
    assert.match(page.visibleText(), /couldn't translate any words|no words found|quota|limit/i);
    assert.equal(page.el("start-btn").disabled, false);
  });
}

test("online quota and error replies cannot become words, and quota is reported",
  { todo: "#23 MyMemory error payloads can be treated as translations" }, async () => {
    const quota = onlinePage({ translate: () => json({
      responseStatus: 429, quotaFinished: true, responseDetails: "Daily quota reached",
      responseData: { translatedText: "MYMEMORY WARNING: YOU USED ALL AVAILABLE FREE TRANSLATIONS" },
    }) });
    const error = onlinePage({ translate: (term) => json({
      responseStatus: 503, responseDetails: "Service unavailable",
      responseData: { translatedText: term },
    }) });
    await quota.start();
    await error.start();
    assert.deepEqual({
      quotaMessageVisible: /quota|limit/i.test(quota.visibleText()),
      quotaQuestion: quota.el("prompt").textContent,
      errorQuestion: error.el("prompt").textContent,
      errorMessageVisible: /couldn't|unavailable|no words found/i.test(error.visibleText()),
    }, { quotaMessageVisible: true, quotaQuestion: "", errorQuestion: "", errorMessageVisible: true });
  });

test("pressing Start again while online words load sends one topic lookup",
  { todo: "#24 Start permits overlapping online loads" }, async () => {
    let release;
    const pending = new Promise((resolve) => { release = resolve; });
    let requests = 0;
    const page = onlinePage({
      related() { requests++; return pending; },
      translate: () => translation("Garten"),
    });
    const first = page.start();
    const second = page.start();
    release(json([]));
    await Promise.all([first, second]);
    assert.equal(page.el("prompt").textContent, "Garten");
    assert.equal(requests, 1);
  });
