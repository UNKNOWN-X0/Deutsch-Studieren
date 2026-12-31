const progressNotice = document.getElementById("progress-notice");
let canSaveProgress = true;

function useSessionProgress() {
  canSaveProgress = false;
  progressNotice.textContent =
    "You can still practice, but new progress is not saved in this browser.";
}

function readProgress() {
  let raw;
  try {
    raw = localStorage.getItem("germanSRS");
  } catch {
    useSessionProgress();
    return {};
  }
  if (raw === null) return {};

  let saved;
  try {
    saved = JSON.parse(raw);
  } catch {
    // Keep the original value below, just as for valid JSON of the wrong shape.
  }

  let progress = {};
  if (saved && typeof saved === "object" && !Array.isArray(saved)) {
    const entries = Object.entries(saved);
    const valid = entries.filter(([, entry]) =>
      Number.isSafeInteger(entry?.total) && entry.total > 0 &&
      Number.isSafeInteger(entry.correct) && entry.correct >= 0 &&
      entry.correct <= entry.total,
    );
    if (valid.length === entries.length) return saved;
    progress = Object.fromEntries(valid);
  }

  // Never replace an unreadable value unless we can preserve it first.
  try {
    const backup = localStorage.getItem("germanSRS.broken");
    if (backup === null) localStorage.setItem("germanSRS.broken", raw);
    else if (backup !== raw) {
      useSessionProgress();
      return progress;
    }
    progressNotice.textContent =
      "Some progress could not be read. A backup was kept in this browser.";
  } catch {
    useSessionProgress();
  }
  return progress;
}

function saveSRSData() {
  if (!canSaveProgress) return;
  try {
    localStorage.setItem("germanSRS", JSON.stringify(srsData));
  } catch {
    useSessionProgress();
  }
}

function getSRSWeight(word) {
  const key = `${word.word_de}_${word.word_en}`;
  const data = srsData[key];
  if (!data) return 1;
  const successRate = data.correct / data.total;
  return 1 + (1 - successRate) * 3;
}

function updateSRS(word, isCorrect) {
  const key = `${word.word_de}_${word.word_en}`;
  if (!srsData[key])
    srsData[key] = { correct: 0, total: 0, lastPracticed: null };
  srsData[key].total++;
  if (isCorrect) srsData[key].correct++;
  srsData[key].lastPracticed = new Date().toISOString();
  saveSRSData();
}

function selectWordWithSRS() {
  if (usedWords.length >= filtered.length) usedWords = [];
  const available = filtered.filter((w) => !usedWords.includes(w));
  if (available.length === 0) return null;

  const weights = available.map((w) => getSRSWeight(w));
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);

  let random = Math.random() * totalWeight;
  for (let i = 0; i < available.length; i++) {
    random -= weights[i];
    if (random <= 0) {
      current = available[i];
      usedWords.push(current);
      return current;
    }
  }

  current = available[0];
  usedWords.push(current);
  return current;
}

