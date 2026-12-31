const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createPage, createStorage, word } = require("./helpers.cjs");

const dog = word("der Hund", "dog");
const cat = word("die Katze", "cat");

test("saved progress records the word, hits, attempts and time and is shown on reopening", async () => {
  const page = createPage({ words: [dog] });
  await page.start();
  page.answer("dog");
  page.runTimers();
  const before = Date.now();
  page.answer("cat");
  const saved = page.storage.getItem("germanSRS");
  assert.ok(saved, "Expected practice progress in local storage");
  const data = JSON.parse(saved);
  assert.deepEqual(Object.keys(data), ["der Hund_dog"]);
  const { correct, total, lastPracticed } = data["der Hund_dog"];
  assert.deepEqual({ correct, total }, { correct: 1, total: 2 });
  const timestamp = Date.parse(lastPracticed);
  assert.ok(timestamp >= before && timestamp <= Date.now(), lastPracticed);

  const reopened = createPage({ words: [dog], storage: page.storage });
  reopened.el("show-progress-btn").click();
  assert.match(reopened.visibleText(), /Words Practiced\s+1\b/);
});

test("no history gives words equal weight, a miss raises weight and a hit lowers it", async () => {
  const storage = createStorage();
  async function dogSelections() {
    let count = 0;
    for (let i = 0; i < 10; i++) {
      const page = createPage({ words: [dog, cat], storage, random: () => (i + 0.5) / 10 });
      await page.start();
      if (page.el("prompt").textContent === dog.word_de) count++;
    }
    return count;
  }
  const unseen = await dogSelections();
  assert.equal(unseen, 5);

  const practice = createPage({ words: [dog], storage });
  await practice.start();
  practice.answer("cat");
  const afterMiss = await dogSelections();
  assert.ok(afterMiss > unseen, `Dog selections after a miss: ${afterMiss} vs ${unseen} before`);

  practice.runTimers();
  practice.answer("dog");
  const afterHit = await dogSelections();
  assert.ok(afterHit < afterMiss, `Dog selections after a hit: ${afterHit} vs ${afterMiss} before`);
});
