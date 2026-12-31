const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createPage } = require("./helpers.cjs");

const words = createPage().context.window.GERMAN_WORDS;
const nounCategories = [
  "animals", "body", "city", "clothes", "family", "food", "house",
  "professions", "school", "time", "transportation", "weather",
];
const knownCategories = new Set([
  ...nounCategories, "adjectives", "colors", "directions", "most common 1000",
  "numbers", "prepositions", "pronouns", "questions", "verbs",
]);
const text = (value) => typeof value === "string" && value.trim().length > 0;
const plural = (value) => value === null || text(value);
const label = (entry) => `${entry.category}: ${entry.word_de} → ${entry.word_en}`;

test("every bundled entry has the required text and valid plural and optional fields", () => {
  const invalid = [];
  for (const [index, entry] of words.entries()) {
    const fields = {
      word_de: text(entry.word_de),
      word_en: text(entry.word_en),
      category: text(entry.category),
      "forms.plural": plural(entry.forms?.plural),
      word_en_plural: plural(entry.word_en_plural),
      value: !("value" in entry) || Number.isFinite(entry.value),
      example_de: !("example_de" in entry) || text(entry.example_de),
      example_en: !("example_en" in entry) || text(entry.example_en),
    };
    for (const [field, valid] of Object.entries(fields)) {
      if (!valid) invalid.push(`entry ${index + 1} (${label(entry)}): ${field}`);
    }
  }
  assert.deepEqual(invalid, []);
});

test("every bundled entry belongs to a known category", () => {
  assert.deepEqual(Array.from(words).filter((entry) => !knownCategories.has(entry.category)).map(label), []);
});

test("German nouns in noun categories begin with der, die or das", () => {
  const invalid = Array.from(words).filter((entry) =>
    nounCategories.includes(entry.category) && !/^(der|die|das)\s+\S/.test(entry.word_de));
  assert.deepEqual(invalid.map(label), []);
});

function entryKey(entry) {
  // Sort keys so a reordered copy also counts as an exact duplicate.
  return JSON.stringify(entry, Object.keys({ ...entry, ...entry.forms }).sort());
}

function duplicates() {
  const occurrences = new Map();
  for (const entry of words) {
    const key = entryKey(entry);
    const group = occurrences.get(key) ?? { key, name: label(entry), count: 0 };
    group.count++;
    occurrences.set(key, group);
  }
  return [...occurrences.values()].filter((group) => group.count > 1);
}

const describeDuplicate = ({ name, count }) => `${name} (${count} copies)`;
const knownDuplicate = entryKey({
  word_de: "es", word_en: "it", category: "pronouns", forms: { plural: null }, word_en_plural: "it",
});

test("the bundled list has no additional exact duplicates", () => {
  const unexpected = duplicates().filter(({ key, count }) => key !== knownDuplicate || count !== 2);
  assert.deepEqual(unexpected.map(describeDuplicate), []);
});

test("the bundled list has no exact duplicates",
  { todo: "words.js duplicate entry: pronouns: es → it (2 copies)" }, () => {
    assert.deepEqual(duplicates().map(describeDuplicate), []);
  });
