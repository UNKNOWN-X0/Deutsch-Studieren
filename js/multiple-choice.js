function setupMultipleChoiceQuestion() {
  if (direction === "de-to-en") {
    document.getElementById("mc-prompt").textContent =
      current.word_de +
      (current.forms && current.forms.plural
        ? ` (Pl: ${current.forms.plural})`
        : "");
  } else {
    document.getElementById("mc-prompt").textContent = current.word_en;
  }

  const correctAnswer =
    direction === "de-to-en" ? current.word_en : current.word_de;
  const options = generateMultipleChoiceOptions(correctAnswer, direction);

  showOptions(options, correctAnswer);
}

function setupGenderQuestion() {
  const article = genderArticle(current);
  document.getElementById("mc-prompt").textContent =
    `${current.word_de.replace(ARTICLE, "")} (${current.word_en})`;
  showOptions(["der", "die", "das"], article, current.word_de);
}

// shown is the answer as the feedback prints it
function showOptions(options, correctAnswer, shown = correctAnswer) {
  const optionsContainer = document.getElementById("mc-options");
  optionsContainer.innerHTML = "";
  optionsContainer.className = practiceMode === "gender" ? "mc-options articles" : "mc-options";

  options.forEach((option) => {
    const btn = document.createElement("button");
    btn.className = "mc-option";
    btn.textContent = option;
    btn.addEventListener("click", () =>
      handleMultipleChoiceAnswer(option, correctAnswer, shown),
    );
    optionsContainer.appendChild(btn);
  });
}

function generateMultipleChoiceOptions(correctAnswer, dir) {
  const options = [correctAnswer];
  const alsoRight = rightOptionCheck(current, dir);
  const wrongAnswers = filtered
    .filter((w) => w.word_en && w.word_de && !alsoRight(w))
    .map((w) => (dir === "de-to-en" ? w.word_en : w.word_de))
    .filter((v, i, a) => a.indexOf(v) === i)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  options.push(...wrongAnswers);
  return options.sort(() => Math.random() - 0.5);
}

function handleMultipleChoiceAnswer(selected, correct, shown = correct) {
  if (!current || answerLocked) return;
  answerLocked = true;
  totalCount++;
  const isCorrect = selected.toLowerCase() === correct.toLowerCase();

  if (isCorrect) {
    correctCount++;
    streakCount++;
    feedbackEl.textContent = shown === correct ? "🎉 Correct!" : `🎉 Correct! ${shown}`;
    feedbackEl.className = "correct";
    updateSRS(current, true);
  } else {
    streakCount = 0;
    feedbackEl.textContent = `❌ Incorrect. Correct answer: ${shown}`;
    feedbackEl.className = "incorrect";
    updateSRS(current, false);
  }

  updateStats();

  const buttons = document.querySelectorAll(".mc-option");
  buttons.forEach((btn) => (btn.disabled = true));

  answerTimer = setTimeout(() => {
    buttons.forEach((btn) => (btn.disabled = false));
    newWord();
  }, 1500);
}
