// Which page are we on? (banking.html -> "banking")
var votePage = location.pathname.split("/").pop().replace(".html", "");

var voteBox = document.getElementById("vote-box");

if (voteBox) {
  // Build the box (English text; the language switcher translates it)
  voteBox.innerHTML =
    '<h3 data-kn="ಈ ಪುಟ ನಿಮಗೆ ಸಹಾಯಕವಾಗಿತ್ತೇ?">Was this page helpful?</h3>' +
    '<div class="vote-buttons">' +
      '<button class="vote-btn" id="vote-yes" data-kn="👍 ಹೌದು">👍 Yes</button>' +
      '<button class="vote-btn" id="vote-no" data-kn="👎 ಇಲ್ಲ">👎 No</button>' +
    '</div>' +
    '<p class="vote-message" id="vote-message"></p>' +
    '<p class="vote-count" id="vote-count"></p>';

  // Apply the saved language to the new elements
  applyLanguage(currentLang);

  showCounts();

  // If this browser already voted on this page, lock the buttons
  if (localStorage.getItem("voted-" + votePage)) {
    lockButtons();
  }

  document.getElementById("vote-yes").addEventListener("click", function () {
    sendVote(true);
  });
  document.getElementById("vote-no").addEventListener("click", function () {
    sendVote(false);
  });
}

function lockButtons() {
  document.getElementById("vote-yes").disabled = true;
  document.getElementById("vote-no").disabled = true;
}

function showCounts() {
  fetch("/api/votes/" + votePage)
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var el = document.getElementById("vote-count");
      if (!el) return;
      el.textContent = (currentLang === "kn")
        ? "👍 " + data.yes + "   👎 " + data.no
        : "👍 " + data.yes + " found this helpful   👎 " + data.no + " did not";
    })
    .catch(function () {});
}

function sendVote(isHelpful) {
  fetch("/api/votes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ page: votePage, helpful: isHelpful })
  })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (data.success) {
        localStorage.setItem("voted-" + votePage, "1");
        lockButtons();
        document.getElementById("vote-message").textContent =
          (currentLang === "kn") ? "ಧನ್ಯವಾದಗಳು!" : "Thank you!";
        showCounts();
      }
    })
    .catch(function () {});
}
// Refresh the counter text when the language button is clicked
var langBtnVotes = document.querySelector(".lang-btn");
if (langBtnVotes && voteBox) {
  langBtnVotes.addEventListener("click", function () {
    setTimeout(showCounts, 50);
  });
}