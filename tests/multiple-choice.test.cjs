const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createPage, word } = require("./helpers.cjs");

const words = [
  word("der Hund", "dog"), word("die Katze", "cat"),
  word("das Pferd", "horse"), word("die Maus", "mouse"),
];

test("each question includes its answer and three distinct distractors in either direction", async () => {
  for (const [direction, promptKey, answerKey, duplicateChoice] of [
    ["de-to-en", "word_de", "word_en", word("der Rüde", "dog")],
    ["en-to-de", "word_en", "word_de", word("der Hund", "hound")],
  ]) {
    const fixtures = [words[0], duplicateChoice, ...words.slice(1)];
    const page = createPage({ words: fixtures, random: () => 0.7 });
    page.select("direction-select", direction);
    page.select("mode-select", "multiple-choice");
    await page.start();

    const seen = new Set();
    for (let remaining = fixtures.length; remaining > 0; remaining--) {
      const prompt = page.el("mc-prompt").textContent;
      const expected = fixtures.find((item) => item[promptKey] === prompt)?.[answerKey];
      const options = page.el("mc-options").children;
      const labels = options.map((option) => option.textContent);
      assert.equal(labels.length, 4);
      assert.equal(new Set(labels).size, labels.length);
      const answer = options.find((option) => option.textContent === expected);
      assert.ok(answer, `Missing answer for ${prompt}: ${labels.join(", ")}`);
      answer.click();
      assert.equal(page.el("feedback").className, "correct");
      seen.add(prompt);
      page.runTimers();
    }
    assert.deepEqual(seen, new Set(fixtures.map((entry) => entry[promptKey])));
  }
});

test("right and wrong choices each score once, even if clicked again", async () => {
  const page = createPage({ words: words.slice(0, 2) });
  page.select("mode-select", "multiple-choice");
  await page.start();
  let options = page.el("mc-options").children;
  assert.deepEqual(options.map((option) => option.textContent).sort(), ["cat", "dog"]);
  const right = options.find((option) => option.textContent === "dog");
  right.click();
  right.click();
  assert.equal(page.el("feedback").className, "correct");
  assert.equal(page.el("correct-count").textContent, "1");
  assert.equal(page.el("total-count").textContent, "1");
  assert.ok(options.every((option) => option.disabled));

  page.runTimers();
  options = page.el("mc-options").children;
  const wrong = options.find((option) => option.textContent === "dog");
  wrong.click();
  wrong.click();
  assert.equal(page.el("feedback").className, "incorrect");
  assert.match(page.el("feedback").textContent, /cat/);
  assert.equal(page.el("correct-count").textContent, "1");
  assert.equal(page.el("total-count").textContent, "2");
  assert.equal(page.el("streak-count").textContent, "0");
});
