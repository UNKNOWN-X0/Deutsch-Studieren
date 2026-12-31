const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createPage, word } = require("./helpers.cjs");

// Asks the first of the given words once and returns the page after the answer.
async function ask(words, answer, dir = "de-to-en") {
  const page = createPage({ words: [].concat(words) });
  page.select("direction-select", dir);
  await page.start();
  page.answer(answer);
  return { right: page.el("correct-count").textContent === "1", says: page.el("feedback").textContent };
}
const door = { ...word("die Tür", "door"), forms: { plural: "die Türen" } };

test("a noun counts without its article, and the feedback shows it", async () => {
  for (const answer of ["Tür", "tuer", "die tür", "Türen", "die Tür".normalize("NFD")]) {
    const { right, says } = await ask(door, answer, "en-to-de");
    assert.ok(right, answer);
    if (answer !== "die Tür") assert.match(says, /die Tür/, answer);
  }
  assert.equal((await ask(door, "die Tür", "en-to-de")).says, "🎉 Correct!");
});

test("a wrong article, a wrong word and an empty answer do not count", async () => {
  for (const answer of ["der Tür", "die Tor", "", "die"]) {
    const { right, says } = await ask(door, answer, "en-to-de");
    assert.ok(!right, answer);
    assert.match(says, /Correct answer: die Tür or die Türen/);
  }
});

test("ü is not u: schon is not an answer for schön", async () => {
  assert.ok(!(await ask(word("schön", "beautiful"), "schon", "en-to-de")).right);
});

test("feedback names the other meanings once", async () => {
  const words = [word("wie", "as"), word("wie", "like"), word("wie", "how")];
  assert.equal((await ask(words, "like")).says, "🎉 Correct! like (also: as, how)");
  assert.equal((await ask(words, "cat")).says, "❌ Incorrect. Correct answer: as (also: like, how)");
  const verb = [word("tun", "to do"), word("tun", "do")];
  assert.equal((await ask(verb, "to do")).says, "🎉 Correct!");
});

test("English to German accepts every listed word for the prompt", async () => {
  const words = [word("die Oma", "grandmother"), word("die Großmutter", "grandmother")];
  const { right, says } = await ask(words, "grossmutter", "en-to-de");
  assert.ok(right);
  assert.equal(says, "🎉 Correct! die Großmutter (also: die Oma)");
});

test("notes and verbs still tell words apart from English to German", async () => {
  const teachers = [word("der Lehrer", "teacher (male)"), word("die Lehrerin", "teacher (female)")];
  assert.ok(!(await ask(teachers, "Lehrerin", "en-to-de")).right);
  assert.ok(!(await ask([word("arbeiten", "to work"), word("die Arbeit", "work")], "Arbeit", "en-to-de")).right);
  assert.ok(!(await ask([word("an", "at/on"), word("bei", "at")], "bei", "en-to-de")).right);
});

test("a slash verb counts for each half, with or without to", async () => {
  for (const answer of ["make", "to make", "do", "to do", "to make/do"])
    assert.ok((await ask(word("machen", "to make/do"), answer)).right, answer);
});

test("no bundled question offers two right options in multiple choice", () => {
  const { context } = createPage();
  const problems = [];
  const words = context.window.GERMAN_WORDS;
  for (const dir of ["de-to-en", "en-to-de"]) {
    const text = (w) => (dir === "de-to-en" ? w.word_en : w.word_de);
    for (const entry of words) {
      const alsoRight = context.rightOptionCheck(entry, dir);
      const wrong = words.filter((w) => w.category === entry.category && !alsoRight(w));
      if (new Set(wrong.map(text)).size < 3) problems.push(`${entry.word_de}: too few options`);
      if (wrong.some((w) => text(w) === text(entry))) problems.push(`${entry.word_de}: repeats its answer`);
      if (dir === "de-to-en" && wrong.some((w) => w.word_de === entry.word_de)) problems.push(entry.word_de);
    }
  }
  assert.deepEqual([...problems], []);
});

test("matching deals no two cards with the same text or meaning", async () => {
  const words = [word("sie", "her"), word("ihr", "her"), word("sie", "she"), word("wir", "we")];
  const page = createPage({ words });
  page.select("mode-select", "matching");
  await page.start();
  const cards = page.el("matching-grid").children.map((card) => card.textContent);
  assert.equal(new Set(cards).size, cards.length);
  assert.ok(cards.length >= 4);
});

test("gender mode asks for the article and shows the noun with it", async () => {
  const page = createPage({ words: [word("das Haus", "house"), word("laufen", "to run")] });
  page.select("mode-select", "gender");
  assert.equal(page.el("direction-select").disabled, true);
  await page.start();
  assert.equal(page.el("mc-prompt").textContent, "Haus (house)");
  const options = page.el("mc-options").children;
  assert.deepEqual(options.map((option) => option.textContent), ["der", "die", "das"]);
  options[2].click();
  assert.equal(page.el("feedback").textContent, "🎉 Correct! das Haus");
  page.runTimers();
  page.el("mc-options").children[0].click();
  assert.equal(page.el("feedback").textContent, "❌ Incorrect. Correct answer: das Haus");
  page.select("mode-select", "input");
  assert.equal(page.el("direction-select").disabled, false);
});

test("gender mode leaves out plurals and explains an empty category", async () => {
  const page = createPage({ words: [{ ...word("die Schuhe", "shoes"), is_plural: true }, word("gehen", "to go")] });
  page.select("mode-select", "gender");
  await page.start();
  assert.match(page.visibleText(), /No nouns with der, die or das here/);
});

test("bundled plurals are marked, so gender mode never asks for them", () => {
  const words = [...createPage().context.window.GERMAN_WORDS];
  const plurals = new Set(words.map((w) => w.forms?.plural).filter(Boolean));
  // die Schuhe is its own plural in the list; a singular never equals another word's plural here
  const unmarked = words.filter((w) => !w.is_plural && plurals.has(w.word_de));
  assert.deepEqual(unmarked.map((w) => w.word_de), []);
});
