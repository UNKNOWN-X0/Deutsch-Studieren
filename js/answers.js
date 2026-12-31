// What counts as a right answer. Pure helpers shared by the practice modes.

const ARTICLE = /^(der|die|das)\s+(?=\S)/i;

// One spelling for comparing: lower case, single spaces, and ä ö ü ß as ae oe ue ss.
function normalAnswer(text) {
  return text
    .normalize("NFC")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss");
}

// "to make/do" → ["to make/do", "to make", "to do"]
function englishParts(text) {
  const verb = /^to\s/i.test(text);
  const parts = text.split("/").map((part) => part.trim()).filter(Boolean);
  return [text, ...parts.map((part) => (verb && !/^to\s/i.test(part) ? `to ${part}` : part))].map(normalAnswer);
}

const withoutTo = (texts) => texts.flatMap((text) => [text, text.replace(/^to /, "")]);

// Every way to type one English answer: "to" and a note in brackets may be left out.
// Kept per text, because a question compares its prompt with the whole word list.
const formsByText = new Map();
function englishForms(text) {
  if (!formsByText.has(text))
    formsByText.set(text, withoutTo(englishParts(text)).flatMap((form) => [
      form,
      form.replace(/\s*\([^)]*\)/g, "").trim(),
    ]).filter(Boolean));
  return formsByText.get(text);
}

// The article may be left out; the feedback then shows it.
function germanForms(text) {
  return [text, text.replace(ARTICLE, "")].map(normalAnswer);
}

// Does an entry's English cover everything the prompt asks for? "easy/light" covers "light", not the other way round.
function coversEnglish(prompt, answer) {
  return englishCoverCheck(prompt)(answer);
}

// The same for one prompt against many answers, without taking the prompt apart each time.
function englishCoverCheck(prompt) {
  const [whole, ...parts] = englishParts(prompt);
  return (answer) => {
    const forms = englishForms(answer);
    return forms.includes(whole) || parts.every((part) => forms.includes(part));
  };
}

// Every listed word that answers the question about this one, itself first.
function entriesWithSameMeaning(word, dir) {
  const matches =
    dir === "de-to-en" ? undefined : englishCoverCheck(word.word_en);
  const known = [...new Set([...filtered, ...vocab])].filter((w) =>
    w.word_en && w.word_de && (matches ? matches(w.word_en) : w.word_de === word.word_de),
  );
  return [word, ...known.filter((w) => w !== word)];
}

function answersOf(word, dir) {
  return dir === "de-to-en"
    ? [word.word_en, word.word_en_plural].filter(Boolean)
    : [word.word_de, word.forms?.plural].filter(Boolean);
}

// The stored answer that the typed text matches, or undefined.
function findAnswer(typed, word, dir) {
  const user = normalAnswer(typed);
  if (!user) return undefined;
  // Numbers can be answered in digits too
  if (typeof word.value === "number" && user === String(word.value)) return answersOf(word, dir)[0];
  const forms = dir === "de-to-en" ? englishForms : germanForms;
  return entriesWithSameMeaning(word, dir)
    .flatMap((entry) => answersOf(entry, dir))
    .find((answer) => forms(answer).includes(user));
}

// "to make/do (sth)" → ["make", "do"]
function bareParts(text) {
  return text.replace(/\s*\([^)]*\)/g, "").split("/")
    .map((part) => normalAnswer(part).replace(/^to /, ""));
}

// The other listed answers, without the ones that only repeat a shown answer ("do" after "to do").
function otherAnswers(word, dir, shown) {
  const others = [];
  for (const entry of entriesWithSameMeaning(word, dir)) {
    const [answer] = answersOf(entry, dir);
    const repeats = [...shown, ...others].some((other) =>
      bareParts(answer).every((part) => bareParts(other).includes(part)),
    );
    if (!repeats) others.push(answer);
  }
  return others;
}

// A check for this question: would another word also be right as an option?
function rightOptionCheck(word, dir) {
  const same = entriesWithSameMeaning(word, dir);
  if (dir === "en-to-de") {
    const right = new Set(same.map((entry) => entry.word_de));
    return (option) => right.has(option.word_de);
  }
  const right = new Set(same.flatMap((entry) => withoutTo(englishParts(entry.word_en))));
  return (option) => withoutTo(englishParts(option.word_en)).some((form) => right.has(form));
}

// "das Haus" → "das"; undefined for words without a gender to ask about, such as verbs and plurals.
function genderArticle(word) {
  if (word.is_plural) return undefined;
  return word.word_de.match(ARTICLE)?.[1].toLowerCase();
}
