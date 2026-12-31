const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createPage, word } = require("./helpers.cjs");

const words = [word("der Hund", "dog"), word("die Katze", "cat"), word("das Pferd", "horse")];
const cards = (page) => page.el("matching-grid").children;
const card = (page, label) => cards(page).find((item) => item.textContent === label);

async function startMatching() {
  const page = createPage({ words });
  page.select("mode-select", "matching");
  await page.start();
  return page;
}

test("a wrong pair clears and the same cards can then be matched correctly", async () => {
  const page = await startMatching();
  const dog = card(page, "der Hund");
  const cat = card(page, "cat");
  dog.click();
  cat.click();
  assert.equal(cards(page).filter((item) => item.classList.contains("matched")).length, 0);
  assert.ok(dog.classList.contains("selected") && cat.classList.contains("selected"));
  page.runTimers();
  assert.equal(cards(page).filter((item) => item.classList.contains("selected")).length, 0);
  dog.click();
  card(page, "dog").click();
  assert.ok(dog.classList.contains("matched"));
});

test("matching every pair completes the game and starts a playable new round", async () => {
  const page = await startMatching();
  assert.equal(cards(page).length, words.length * 2);
  for (const entry of words) {
    const german = card(page, entry.word_de);
    const english = card(page, entry.word_en);
    german.click();
    english.click();
    assert.ok(german.classList.contains("matched") && english.classList.contains("matched"));
  }
  assert.match(page.el("feedback").textContent, /all pairs matched/i);
  page.runTimers();
  assert.equal(cards(page).length, words.length * 2);
  assert.ok(cards(page).every((item) => !item.classList.contains("matched")));
  card(page, "der Hund").click();
  card(page, "dog").click();
  assert.ok(card(page, "dog").classList.contains("matched"));
});

test("a correct match counts toward the score and saved word progress",
  { todo: "#21 matching leaves the score and spaced repetition unchanged" }, async () => {
    const page = await startMatching();
    card(page, "der Hund").click();
    card(page, "dog").click();
    const progress = JSON.parse(page.storage.getItem("germanSRS"))["der Hund_dog"];
    assert.deepEqual({
      correct: page.el("correct-count").textContent,
      total: page.el("total-count").textContent,
      savedCorrect: progress?.correct,
      savedTotal: progress?.total,
    }, { correct: "1", total: "1", savedCorrect: 1, savedTotal: 1 });
  });
