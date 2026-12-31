function handleSubmit() {
  if (!current || answerLocked) return;
  answerLocked = true;
  submitBtn.disabled = true;
  const typed = answerInput.value.trim();
  const answer = findAnswer(typed, current, direction);
  const expected = answersOf(current, direction);
  const others = otherAnswers(current, direction, answer ? [answer] : expected);
  const also = others.length ? ` (also: ${others.join(", ")})` : "";
  let readingTime = 2500;

  totalCount++;

  if (answer) {
    correctCount++;
    streakCount++;
    // Show the full form when the typed one left something out, such as the article
    if (typed === answer && !also) {
      feedbackEl.textContent = "🎉 Correct!";
      readingTime = 1500;
    } else feedbackEl.textContent = `🎉 Correct! ${answer}${also}`;
    feedbackEl.className = "correct";
    updateSRS(current, true);
  } else {
    streakCount = 0;
    feedbackEl.textContent = `❌ Incorrect. Correct answer: ${[...new Set(expected)].join(" or ")}${also}`;
    feedbackEl.className = "incorrect";
    updateSRS(current, false);
  }

  updateStats();
  answerTimer = setTimeout(newWord, readingTime);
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
