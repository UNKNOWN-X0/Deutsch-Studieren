async function handleStart() {
  clearTimeout(answerTimer);
  clearTimeout(matchingTimer);
  selectedCard = null;
  matchingBusy = false;
  answerLocked = false;
  submitBtn.disabled = false;
  direction = directionSelect.value;
  practiceMode = modeSelect.value;
  sourceType = sourceSelect.value;

  // End the old session first, so a failed start never leaves its question on screen
  progressSection.classList.add("hidden");
  practiceSection.classList.add("hidden");
  current = null;
  filtered = [];
  showOnlineStatus(false, "");

  if (sourceType === "online") {
    const topic = topicInput.value.trim();
    if (!topic) {
      showOnlineStatus(
        false,
        "Please type a topic to fetch words online (e.g. 'cooking', 'space')!",
      );
      return;
    }
    filtered = await fetchOnlineVocabulary(topic);
  } else {
    const category = categorySelect.value.toLowerCase();
    filtered = vocab.filter((w) => w.category.toLowerCase() === category);
  }

  const loaded = filtered.length;
  if (practiceMode === "gender") filtered = filtered.filter(genderArticle);

  if (!filtered.length) {
    if (loaded)
      showOnlineStatus(
        false,
        `No nouns with der, die or das here. Try a different ${sourceType === "online" ? "topic" : "category"}.`,
      );
    // An online load has already said why it found nothing
    else if (sourceType !== "online")
      showOnlineStatus(false, "No words found! Try a different category.");
    return;
  }

  practiceSection.classList.remove("hidden");
  correctCount = 0;
  totalCount = 0;
  streakCount = 0;
  usedWords = [];
  matchedCount = 0;
  updateStats();

  // Show SRS info box
  srsInfoEl.classList.remove("hidden");

  showModeSection(practiceMode);

  if (practiceMode === "matching") {
    setupMatchingGame();
  } else {
    newWord();
  }
}

function showModeSection(mode) {
  inputModeSection.classList.add("hidden");
  multipleChoiceModeSection.classList.add("hidden");
  matchingModeSection.classList.add("hidden");

  if (mode === "input") inputModeSection.classList.remove("hidden");
  else if (mode === "multiple-choice" || mode === "gender")
    multipleChoiceModeSection.classList.remove("hidden");
  else if (mode === "matching") matchingModeSection.classList.remove("hidden");
}

function newWord() {
  clearTimeout(answerTimer);
  answerLocked = false;
  submitBtn.disabled = false;
  const word = selectWordWithSRS();
  if (!word) return;
  current = word;

  if (practiceMode === "input") setupInputQuestion();
  else if (practiceMode === "multiple-choice") setupMultipleChoiceQuestion();
  else if (practiceMode === "gender") setupGenderQuestion();

  answerInput.value = "";
  answerInput.focus();
  feedbackEl.textContent = "";
  feedbackEl.className = "";
}

function setupInputQuestion() {
  if (direction === "de-to-en") {
    promptEl.textContent =
      current.word_de +
      (current.forms && current.forms.plural
        ? ` (Pl: ${current.forms.plural})`
        : "");
  } else {
    promptEl.textContent = current.word_en;
  }
}
