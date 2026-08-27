const answers = {
  q1: "b",
  q2: "a",
  q3: "c",
  q4: "c",
  q5: "a",
  q6: "b",
  q7: "c",
  q8: "a",
  q9: "b",
  q10: "c",
  q11: "b",
  q12: "b",
  q13: "a",
  q14: "b",
  q15: "a",
  q16: "c",
  q17: "a",
  q18: "c",
  q19: "b",
  q20: "b",
  q21: "c",
  q22: "c",
  q23: "a",
  q24: "b",
  q25: "a",
  q26: "c",
  q27: "a",
  q28: "c",
  q29: "b",
  q30: "a",
  q31: "c",
  q32: "b",
  q33: "c",
  q34: "b",
  q35: "c",
  q36: "a",
  q37: "b",
  q38: "c",
  q39: "a",
  q40: "b",
  q41: "c",
  q42: "c",
  q43: "b",
  q44: "a",
  q45: "c",
  q46: "b",
  q47: "a",
  q48: "a",
  q49: "b",
  q50: "c"
};

const checkButton = document.getElementById("checkButton");
const finishPartOneButton = document.getElementById("finishPartOneButton");
const continuePartTwoButton = document.getElementById("continuePartTwoButton");
const partOneMessage = document.getElementById("partOneMessage");
const partTwoSection = document.getElementById("partTwoSection");
const testActions = document.getElementById("testActions");
const resultBox = document.getElementById("resultBox");
const resultTitle = document.getElementById("resultTitle");
const scoreText = document.getElementById("scoreText");
const levelText = document.getElementById("levelText");
const shareResult = document.getElementById("shareResult");
const copyResultButton = document.getElementById("copyResultButton");
const copyStatus = document.getElementById("copyStatus");
const totalQuestions = Object.keys(answers).length;
let resultToShare = "";
let copyStatusTimeout;

function getScore(from, to) {
  let score = 0;
  let answered = 0;

  for (let number = from; number <= to; number++) {
    const question = `q${number}`;
    const selected = document.querySelector(`input[name="${question}"]:checked`);

    if (selected) {
      answered++;
      if (selected.value === answers[question]) {
        score++;
      }
    }
  }

  return { score, answered };
}

function getPartOneRecommendation(score) {
  if (score <= 7) return "Kid's Box 1";
  if (score <= 15) return "Kid's Box 2";
  if (score <= 23) return "Kid's Box 3";
  return "Kid's Box 4";
}

function getResultWithUrl() {
  return `${resultToShare}\n\n${window.location.href}`;
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fall back for browsers that block Clipboard API access.
    }
  }

  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();

  const copied = document.execCommand("copy");
  textArea.remove();

  if (!copied) {
    throw new Error("Copy command failed");
  }
}

document.querySelectorAll("[data-share]").forEach((button) => {
  button.addEventListener("click", () => {
    const pageUrl = window.location.href;
    const encodedUrl = encodeURIComponent(pageUrl);
    const encodedText = encodeURIComponent(resultToShare);
    const encodedResultWithUrl = encodeURIComponent(`${resultToShare}\n\n${pageUrl}`);
    let shareUrl;

    if (button.dataset.share === "telegram") {
      shareUrl = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;
    } else if (button.dataset.share === "whatsapp") {
      shareUrl = `https://wa.me/?text=${encodedResultWithUrl}`;
    } else if (button.dataset.share === "vk") {
      shareUrl = `https://vk.com/share.php?url=${encodedUrl}&title=${encodedText}`;
    } else {
      shareUrl = `https://max.ru/:share?text=${encodedResultWithUrl}`;
    }

    window.open(shareUrl, "_blank", "noopener,noreferrer");
  });
});

copyResultButton.addEventListener("click", async () => {
  try {
    await copyText(getResultWithUrl());
    copyStatus.textContent = "Result copied!";
    clearTimeout(copyStatusTimeout);
    copyStatusTimeout = setTimeout(() => {
      copyStatus.textContent = "";
    }, 2200);
  } catch {
    copyStatus.textContent = "Could not copy the result.";
  }
});

continuePartTwoButton.addEventListener("click", () => {
  partOneMessage.textContent = "";
  partTwoSection.hidden = false;
  testActions.hidden = false;
  partTwoSection.classList.add("part-two-revealed");
  partTwoSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

finishPartOneButton.addEventListener("click", () => {
  const { score, answered } = getScore(1, 25);

  if (answered < 25) {
    partOneMessage.textContent = "Please answer all 25 questions in Part 1 first.";
    return;
  }

  const recommendation = getPartOneRecommendation(score);
  partOneMessage.textContent = "";
  resultTitle.textContent = "Part 1 completed";
  scoreText.textContent = `Score: ${score} / 25`;
  levelText.innerHTML = `Preliminary recommendation: ${recommendation}<br><br>Part 2 is needed to confirm the level and assess Kid's Box 5–6.`;
  resultToShare = `\u{1F393} My Kid's Box Placement Test Result:\nPart 1 score: ${score}/25\nPreliminary recommendation: ${recommendation}\nPart 2 is needed to confirm the level and assess Kid's Box 5–6.`;
  shareResult.hidden = false;
  resultBox.hidden = false;
  resultBox.scrollIntoView({ behavior: "smooth", block: "center" });
});

checkButton.addEventListener("click", () => {
  let score = 0;
  let answered = 0;

  for (const [question, correctAnswer] of Object.entries(answers)) {
    const selected = document.querySelector(
      `input[name="${question}"]:checked`
    );

    if (selected) {
      answered++;

      if (selected.value === correctAnswer) {
        score++;
      }
    }
  }

  resultTitle.textContent = "Your result";
  resultBox.hidden = false;
  scoreText.textContent = `${score} / ${totalQuestions}`;

  if (answered < 50) {
    shareResult.hidden = true;
    levelText.textContent =
      `You answered ${answered} of 50 questions. Please complete all questions.`;

    resultBox.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    return;
  }

  let recommendation;

  if (score <= 7) {
    recommendation = "Kid’s Box 1";
  } else if (score <= 15) {
    recommendation = "Kid’s Box 2";
  } else if (score <= 23) {
    recommendation = "Kid’s Box 3";
  } else if (score <= 31) {
    recommendation = "Kid’s Box 4";
  } else if (score <= 39) {
    recommendation = "Kid’s Box 5";
  } else if (score <= 47) {
    recommendation = "Kid’s Box 6";
  } else {
    recommendation = "Kid’s Box 6 — excellent result.";
  }

  levelText.textContent = `Recommendation: ${recommendation}`;
  resultToShare = `\u{1F393} My Kid's Box Placement Test Result:\nScore: ${score}/${totalQuestions}\nRecommended level: ${recommendation}`;
  shareResult.hidden = false;

  resultBox.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});
