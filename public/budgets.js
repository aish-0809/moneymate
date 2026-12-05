// 1. Give this browser a random ID the first time (no login needed)
var browserId = localStorage.getItem("browserId");
if (!browserId) {
  browserId = "b-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
  localStorage.setItem("browserId", browserId);
}

var saveBtn = document.getElementById("save-btn");
var saveMsg = document.getElementById("save-msg");
var historyBox = document.getElementById("history-box");
var calcBtn = document.querySelector(".calc-btn");

// 2. Show the Save button after a successful calculation
if (calcBtn) {
  calcBtn.addEventListener("click", function () {
    var income = Number(document.getElementById("income").value);
    saveMsg.textContent = "";
    if (income > 0) {
      saveBtn.classList.add("show");
    } else {
      saveBtn.classList.remove("show");
    }
  });
}

// 3. Send the result to the server
if (saveBtn) {
  saveBtn.addEventListener("click", function () {
    fetch("/api/budgets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        browserId: browserId,
        income: document.getElementById("income").value,
        needs: document.getElementById("needs").value,
        wants: document.getElementById("wants").value
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.success) {
          saveMsg.textContent = (currentLang === "kn")
            ? "✅ ಫಲಿತಾಂಶ ಉಳಿಸಲಾಗಿದೆ!"
            : "✅ Result saved!";
          saveBtn.classList.remove("show");
          loadHistory();
        } else {
          saveMsg.textContent = (currentLang === "kn")
            ? "⚠️ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ."
            : "⚠️ Could not save.";
        }
      })
      .catch(function () {
        saveMsg.textContent = (currentLang === "kn")
          ? "⚠️ ಸರ್ವರ್ ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ."
          : "⚠️ Could not reach the server.";
      });
  });
}

// 4. Load and show this browser's history
function loadHistory() {
  if (!historyBox) return;
  fetch("/api/budgets/" + browserId)
    .then(function (r) { return r.json(); })
    .then(function (rows) {
      var kn = (currentLang === "kn");
      if (rows.length === 0) {
        historyBox.innerHTML = "<p>" + (kn
          ? "ಇನ್ನೂ ಯಾವುದೇ ಉಳಿಸಿದ ಫಲಿತಾಂಶಗಳಿಲ್ಲ."
          : "No saved results yet.") + "</p>";
        return;
      }
      var html = '<div class="history-wrap"><table class="history-table"><tr>' +
        "<th>" + (kn ? "ದಿನಾಂಕ" : "Date") + "</th>" +
        "<th>" + (kn ? "ಆದಾಯ" : "Income") + "</th>" +
        "<th>" + (kn ? "ಅಗತ್ಯಗಳು" : "Needs") + "</th>" +
        "<th>" + (kn ? "ಬಯಕೆಗಳು" : "Wants") + "</th>" +
        "<th>" + (kn ? "ಉಳಿತಾಯ" : "Savings") + "</th></tr>";
      rows.forEach(function (r) {
        var cls = r.savings < 0 ? "neg" : "pos";
        html += "<tr><td>" + r.created_at.slice(0, 10) + "</td>" +
          "<td>₹" + r.income + "</td><td>₹" + r.needs + "</td>" +
          "<td>₹" + r.wants + "</td>" +
          '<td class="' + cls + '">₹' + r.savings + "</td></tr>";
      });
      html += "</table></div>";
      historyBox.innerHTML = html;
    })
    .catch(function () {});
}

loadHistory();
// Rebuild the history table when the language button is clicked
var langBtn = document.querySelector(".lang-btn");
if (langBtn) {
  langBtn.addEventListener("click", function () {
    setTimeout(loadHistory, 50);
  });
}