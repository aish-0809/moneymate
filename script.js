// BUDGET CALCULATOR
function calculateBudget() {
  var income = Number(document.getElementById("income").value);
  var needs = Number(document.getElementById("needs").value);
  var wants = Number(document.getElementById("wants").value);
  var box = document.getElementById("budget-result");
  var kn = (currentLang === "kn");

  box.className = "result-box show";

  if (income <= 0) {
    box.classList.add("result-bad");
    box.innerHTML = kn
      ? "⚠️ ದಯವಿಟ್ಟು ನಿಮ್ಮ ಮಾಸಿಕ ಆದಾಯವನ್ನು ನಮೂದಿಸಿ."
      : "⚠️ Please enter your monthly income.";
    return;
  }

  var savings = income - needs - wants;
  var savingsPercent = Math.round((savings / income) * 100);

  if (savings < 0) {
    box.classList.add("result-bad");
    box.innerHTML = kn
      ? "⚠️ ನೀವು ನಿಮ್ಮ ಆದಾಯಕ್ಕಿಂತ ₹" + Math.abs(savings) + " ಹೆಚ್ಚು ಖರ್ಚು ಮಾಡುತ್ತಿದ್ದೀರಿ.<br>ಬಯಕೆಗಳ ಮೇಲಿನ ಖರ್ಚನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಪ್ರಯತ್ನಿಸಿ."
      : "⚠️ You are spending ₹" + Math.abs(savings) + " more than your income.<br>Try to reduce your spending on wants.";
  } else if (savingsPercent >= 20) {
    box.classList.add("result-good");
    box.innerHTML = kn
      ? "✅ ಅದ್ಭುತ! ಈ ತಿಂಗಳು ನೀವು <b>₹" + savings + "</b> ಉಳಿಸಬಹುದು (ಆದಾಯದ " + savingsPercent + "%).<br>ಹೀಗೆಯೇ ಮುಂದುವರಿಸಿ ಮತ್ತು ಈ ಹಣವನ್ನು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯಲ್ಲಿಡಿ."
      : "✅ Great! You can save <b>₹" + savings + "</b> this month (" + savingsPercent + "% of income).<br>Keep it up and put this money in your bank account.";
  } else {
    box.classList.add("result-bad");
    box.innerHTML = kn
      ? "💡 ಈ ತಿಂಗಳು ನೀವು <b>₹" + savings + "</b> ಉಳಿಸಬಹುದು (ಆದಾಯದ " + savingsPercent + "%).<br>ಕೆಲವು ಬಯಕೆಗಳನ್ನು ಕಡಿಮೆ ಮಾಡಿ ಕನಿಷ್ಠ 20% (₹" + Math.round(income * 0.2) + ") ಉಳಿಸಲು ಪ್ರಯತ್ನಿಸಿ."
      : "💡 You can save <b>₹" + savings + "</b> this month (" + savingsPercent + "% of income).<br>Try to save at least 20% (₹" + Math.round(income * 0.2) + ") by cutting some wants.";
  }
}
// LANGUAGE SWITCHER
var currentLang = localStorage.getItem("lang") || "en";

function applyLanguage(lang) {
  var items = document.querySelectorAll("[data-kn]");

  items.forEach(function (el) {
    if (!el.hasAttribute("data-en")) {
      el.setAttribute("data-en", el.innerHTML);
    }
    if (lang === "kn") {
      el.innerHTML = el.getAttribute("data-kn");
    } else {
      el.innerHTML = el.getAttribute("data-en");
    }
  });

  var inputs = document.querySelectorAll("[data-kn-placeholder]");
  inputs.forEach(function (input) {
    if (!input.hasAttribute("data-en-placeholder")) {
      input.setAttribute("data-en-placeholder", input.placeholder);
    }
    if (lang === "kn") {
      input.placeholder = input.getAttribute("data-kn-placeholder");
    } else {
      input.placeholder = input.getAttribute("data-en-placeholder");
    }
  });

  document.documentElement.lang = lang;

  var btn = document.querySelector(".lang-btn");
  if (btn) {
    btn.textContent = lang === "kn" ? "English" : "ಕನ್ನಡ";
  }

  localStorage.setItem("lang", lang);
  currentLang = lang;
}

function toggleLanguage() {
  applyLanguage(currentLang === "en" ? "kn" : "en");
}

document.addEventListener("DOMContentLoaded", function () {
  applyLanguage(currentLang);
});