const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createPage, word } = require("./helpers.cjs");

const dog = word("der Hund", "dog");

test("setup lists each vocabulary category once, in alphabetical order", () => {
  const page = createPage({ words: [
    word("die Tür", "door", "house"), dog, word("die Katze", "cat"),
  ] });
  assert.deepEqual(page.el("category-select").children.map((option) => option.textContent),
    ["Animals", "House"]);
});

test("source, direction and mode can be switched from the setup controls", async () => {
  const page = createPage({ words: [dog] });
  const hidden = (id) => page.el(id).classList.contains("hidden");
  page.select("source-select", "online");
  assert.equal(hidden("category-group"), true);
  assert.equal(hidden("topic-input-group"), false);
  page.select("source-select", "local");
  assert.equal(hidden("category-group"), false);
  assert.equal(hidden("topic-input-group"), true);

  for (const [direction, mode, prompt, expected] of [
    ["de-to-en", "input", "prompt", dog.word_de],
    ["en-to-de", "multiple-choice", "mc-prompt", dog.word_en],
    ["en-to-de", "matching", "matching-grid", null],
  ]) {
    page.select("direction-select", direction);
    page.select("mode-select", mode);
    await page.start();
    assert.deepEqual(["input", "multiple-choice", "matching"].filter((name) => !hidden(`${name}-mode`)),
      [mode]);
    if (expected) assert.equal(page.el(prompt).textContent, expected);
    else assert.equal(page.el(prompt).children.length, 2);
  }
});

test("starting without a category shows a no-words message and no question", async () => {
  const page = createPage({ words: [dog] });
  page.select("category-select", "");
  await page.start();
  assert.match(page.visibleText(), /no words found/i);
  assert.equal(page.el("prompt").textContent, "");
  assert.equal(page.el("total-count").textContent, "0");
});

test("reset clears saved progress and updates the progress view after confirmation", async () => {
  let confirmed = false;
  const page = createPage({ words: [dog], confirm: () => confirmed });
  await page.start();
  page.answer("dog");
  page.el("show-progress-btn").click();
  const practiced = () => page.el("progress-stats").querySelector(".stat-value").textContent;
  assert.equal(practiced(), "1");
  const saved = page.storage.getItem("germanSRS");

  page.el("reset-progress-btn").click();
  assert.equal(page.storage.getItem("germanSRS"), saved);
  assert.equal(practiced(), "1");
  confirmed = true;
  page.el("reset-progress-btn").click();
  assert.equal(page.storage.getItem("germanSRS"), null);
  assert.equal(practiced(), "0");
  page.el("hide-progress-btn").click();
  assert.match(page.visibleText(), /der Hund/);
});

test("empty-topic guidance and reset confirmation are visible in their views", async () => {
  const page = createPage({ words: [dog] });
  page.select("source-select", "online");
  await page.start();
  const setupMessageVisible = /type a topic/i.test(page.visibleText());

  page.el("show-progress-btn").click();
  page.el("reset-progress-btn").click();
  const resetMessageVisible = /progress reset successfully/i.test(page.visibleText());
  assert.deepEqual({ setupMessageVisible, resetMessageVisible },
    { setupMessageVisible: true, resetMessageVisible: true });
});

test("a failed start ends the old session and shows why", async () => {
  const page = createPage({ words: [dog] });
  await page.start();
  assert.match(page.visibleText(), /der Hund/);
  page.select("source-select", "online");
  await page.start();
  assert.match(page.visibleText(), /type a topic/i);
  assert.doesNotMatch(page.visibleText(), /der Hund/);
  page.el("show-progress-btn").click();
  page.el("hide-progress-btn").click();
  assert.doesNotMatch(page.visibleText(), /der Hund/);

  page.select("source-select", "local");
  await page.start();
  assert.doesNotMatch(page.visibleText(), /type a topic/i);
  assert.match(page.visibleText(), /der Hund/);
});
