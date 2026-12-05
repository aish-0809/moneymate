var selectedRating = 0;
var stars = document.querySelectorAll(".star");

// Colour the stars up to the chosen number
function showStars(n) {
  stars.forEach(function (s) {
    s.classList.toggle("active", Number(s.getAttribute("data-value")) <= n);
  });
}

// Clicking a star sets the rating (clicking the same star again clears it)
stars.forEach(function (s) {
  s.addEventListener("click", function () {
    var value = Number(s.getAttribute("data-value"));
    selectedRating = (selectedRating === value) ? 0 : value;
    showStars(selectedRating);
  });
});

// Show a message under the form
function showResult(good, english, kannada) {
  var box = document.getElementById("fb-result");
  box.className = "result-box show " + (good ? "result-good" : "result-bad");
  box.innerHTML = (currentLang === "kn") ? kannada : english;
}

// Send the feedback to the server
document.getElementById("fb-submit").addEventListener("click", function () {
  var name = document.getElementById("fb-name").value;
  var message = document.getElementById("fb-message").value;

  fetch("/api/feedback", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: name,
      message: message,
      rating: selectedRating || null
    })
  })
    .then(function (response) { return response.json(); })
    .then(function (data) {
      if (data.success) {
        showResult(true,
          "✅ Thank you! Your feedback was sent.",
          "✅ ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ಕಳುಹಿಸಲಾಗಿದೆ.");
        document.getElementById("fb-name").value = "";
        document.getElementById("fb-message").value = "";
        selectedRating = 0;
        showStars(0);
      } else {
        showResult(false,
          "⚠️ Please write a message (at least 3 letters).",
          "⚠️ ದಯವಿಟ್ಟು ಸಂದೇಶ ಬರೆಯಿರಿ (ಕನಿಷ್ಠ 3 ಅಕ್ಷರ).");
      }
    })
    .catch(function () {
      showResult(false,
        "⚠️ Could not reach the server. Please try again.",
        "⚠️ ಸರ್ವರ್ ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.");
    });
});