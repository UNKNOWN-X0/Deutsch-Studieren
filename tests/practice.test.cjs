const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createPage, word } = require("./helpers.cjs");

const dog = { ...word("der Hund", "dog"), forms: { plural: "die Hunde" }, word_en_plural: "dogs" };
const cat = word("die Katze", "cat");

test("after an answer the next word replaces the prompt, answer and feedback", async () => {
  const page = createPage({ words: [dog, cat] });
  await page.start();
  assert.match(page.el("prompt").textContent, /der Hund/);
  page.answer("dog");
  assert.equal(page.el("correct-count").textContent, "1");
  page.runTimers();
  assert.equal(page.el("prompt").textContent, cat.word_de);
  assert.equal(page.el("answer-input").value, "");
  assert.equal(page.el("feedback").textContent, "");
  assert.equal(page.el("submit-btn").disabled, false);
});

test("typed practice shows the German plural and accepts answers in both directions", async () => {
  const page = createPage({ words: [dog] });
  await page.start();
  assert.equal(page.el("prompt").textContent, "der Hund (Pl: die Hunde)");
  page.answer("dogs");
  assert.equal(page.el("correct-count").textContent, "1");

  page.select("direction-select", "en-to-de");
  await page.start();
  assert.equal(page.el("prompt").textContent, "dog");
  page.answer("die Hunde");
  assert.equal(page.el("correct-count").textContent, "1");
});

test("a one-word category can ask the same word again", async () => {
  const page = createPage({ words: [cat] });
  await page.start();
  page.answer("not a translation");
  assert.equal(page.el("feedback").className, "incorrect");
  assert.match(page.el("feedback").textContent, /cat/);
  page.runTimers();
  assert.equal(page.el("prompt").textContent, cat.word_de);
  assert.equal(page.el("feedback").textContent, "");
  assert.equal(page.el("answer-input").value, "");
  page.answer("cat");
  assert.equal(page.el("correct-count").textContent, "1");
  assert.equal(page.el("total-count").textContent, "2");
});

test("typed German accepts ae, oe, ue and ss spellings",
  { todo: "#8 ASCII spellings of umlauts and ß are rejected" }, async () => {
    const cases = [
      [word("der Käse", "cheese"), "der Kaese"],
      [word("schön", "beautiful"), "schoen"],
      [word("die Tür", "door"), "die Tuer"],
      [word("die Straße", "street"), "die Strasse"],
    ];
    const rejected = [];
    for (const [entry, answer] of cases) {
      const page = createPage({ words: [entry] });
      page.select("direction-select", "en-to-de");
      await page.start();
      page.answer(answer);
      if (page.el("correct-count").textContent !== "1") rejected.push(answer);
    }
    assert.deepEqual(rejected, []);
  });

test("every meaning listed for the same German word counts as a correct answer",
  { todo: "#18 a prompt only accepts the translation on the selected row" }, async () => {
    const words = [word("wie", "as"), word("wie", "like"), word("wie", "how"), cat];
    const rejected = [];
    for (const answer of ["as", "like", "how"]) {
      const page = createPage({ words });
      await page.start();
      assert.equal(page.el("prompt").textContent, "wie");
      page.answer(answer);
      if (page.el("correct-count").textContent !== "1") rejected.push(answer);
    }
    const page = createPage({ words });
    page.select("mode-select", "multiple-choice");
    await page.start();
    const meanings = page.el("mc-options").children
      .map((option) => option.textContent).filter((option) => ["as", "like", "how"].includes(option));
    assert.deepEqual({ rejected, correctOptions: meanings.length }, { rejected: [], correctOptions: 1 });
  });

test("English answers can omit infinitive markers and bracketed notes",
  { todo: "#19 English answers require 'to' and parenthetical notes" }, async () => {
    const rejected = [];
    for (const [entry, answer] of [
      [word("surfen", "to surf"), "surf"],
      [word("der Lehrer", "teacher (male)"), "teacher"],
    ]) {
      const page = createPage({ words: [entry] });
      await page.start();
      page.answer(answer);
      if (page.el("correct-count").textContent !== "1") rejected.push(answer);
    }
    assert.deepEqual(rejected, []);
  });

test("wrong German answers show the original capitalization of nouns",
  { todo: "#20 typed corrections lowercase German nouns" }, async () => {
    const page = createPage({ words: [word("die Straße", "street")] });
    page.select("direction-select", "en-to-de");
    await page.start();
    page.answer("unrelated");
    assert.match(page.el("feedback").textContent, /die Straße/);
  });
