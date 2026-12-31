function handleSubmit() {
  if (!current || answerLocked) return;
  answerLocked = true;
  submitBtn.disabled = true;
  const user = answerInput.value.trim().toLowerCase();

  let correctAnswers = [];
  if (direction === "de-to-en") {
    correctAnswers.push(current.word_en);
    if (current.word_en_plural)
      correctAnswers.push(current.word_en_plural);
  } else {
    correctAnswers.push(current.word_de);
    if (current.forms && current.forms.plural)
      correctAnswers.push(current.forms.plural);
  }

  // Numbers can be answered in digits too; the feedback still shows the word.
  if (typeof current.value === "number") correctAnswers.push(String(current.value));

  correctAnswers = [
    ...new Set(
      correctAnswers.flatMap((answer) =>
        [answer, ...answer.split("/")]
          .map((part) => part.trim())
          .filter(Boolean),
      ),
    ),
  ];

  totalCount++;

  // Compare in lower case; the feedback keeps the real spelling
  if (correctAnswers.some((answer) => answer.toLowerCase() === user)) {
    correctCount++;
    streakCount++;
    feedbackEl.textContent = "🎉 Correct!";
    feedbackEl.className = "correct";
    updateSRS(current, true);
  } else {
    streakCount = 0;
    const correctDisplay = correctAnswers.join(" or ");
    feedbackEl.textContent = `❌ Incorrect. Correct answer: ${correctDisplay}`;
    feedbackEl.className = "incorrect";
    updateSRS(current, false);
  }

  updateStats();
  answerTimer = setTimeout(newWord, 1500);
}

function updateProgressDisplay() {
  const statsDiv = document.getElementById("progress-stats");
  const practicedWords = Object.keys(srsData).length;
  const masteredWords = Object.values(srsData).filter((d) => {
    const rate = d.correct / d.total;
    return d.total >= 5 && rate >= 0.8;
  }).length;

  statsDiv.innerHTML = `
    <div class="progress-stat">
      <span class="stat-label">Words Practiced</span>
      <span class="stat-value">${practicedWords}</span>
    </div>
    <div class="progress-stat">
      <span class="stat-label">Words Mastered (80%+ accuracy)</span>
      <span class="stat-value">${masteredWords}</span>
    </div>
  `;
}

function resetProgress() {
  if (
    confirm(
      "Are you sure you want to reset all progress? This cannot be undone.",
    )
  ) {
    try {
      localStorage.removeItem("germanSRS");
      localStorage.removeItem("germanSRS.broken");
    } catch {
      progressNotice.textContent = "Could not reset saved progress in this browser.";
      return;
    }
    canSaveProgress = true;
    progressNotice.textContent = "";
    srsData = {};
    updateProgressDisplay();
    resetMessageEl.textContent = "Progress reset successfully!";
  }
}

init();
