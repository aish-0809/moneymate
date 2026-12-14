/* MoneyMate spending tracker (no login: entries belong to this browser's ID) */
(function () {
  "use strict";
  var app = document.getElementById("tracker-app");
  if (!app) return;

  var browserId = localStorage.getItem("browserId");
  if (!browserId) {
    browserId = "b-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem("browserId", browserId);
  }

  function lang() { return (typeof currentLang !== "undefined" && currentLang === "kn") ? "kn" : "en"; }

  var CATS = [
    { id: "food", icon: "🍚", need: true, en: "Food", kn: "ಆಹಾರ" },
    { id: "rent", icon: "🏠", need: true, en: "House rent", kn: "ಮನೆ ಬಾಡಿಗೆ" },
    { id: "utilities", icon: "💡", need: true, en: "Electricity and water", kn: "ವಿದ್ಯುತ್ ಮತ್ತು ನೀರು" },
    { id: "farming", icon: "🌾", need: true, en: "Farming", kn: "ಕೃಷಿ" },
    { id: "health", icon: "🏥", need: true, en: "Health", kn: "ಆರೋಗ್ಯ" },
    { id: "school", icon: "🎒", need: true, en: "School", kn: "ಶಾಲೆ" },
    { id: "loan", icon: "🏦", need: true, en: "Loan EMI", kn: "ಸಾಲದ ಕಂತು" },
    { id: "mobile", icon: "📱", need: true, en: "Mobile recharge", kn: "ಮೊಬೈಲ್ ರೀಚಾರ್ಜ್" },
    { id: "travel", icon: "🚌", need: true, en: "Travel", kn: "ಪ್ರಯಾಣ" },
    { id: "festival", icon: "🎉", need: false, en: "Festival and functions", kn: "ಹಬ್ಬ ಮತ್ತು ಸಮಾರಂಭ" },
    { id: "shopping", icon: "🛍️", need: false, en: "Shopping", kn: "ಶಾಪಿಂಗ್" },
    { id: "other", icon: "📦", need: false, en: "Other", kn: "ಇತರೆ" }
  ];
  function catOf(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i]; return CATS[CATS.length - 1]; }

  var ADVICE = {
    food: { en: "Buy grains and vegetables in bulk or from the local market, and avoid daily small purchases of packed food.", kn: "ಧಾನ್ಯ, ತರಕಾರಿಗಳನ್ನು ಒಟ್ಟಿಗೆ ಅಥವಾ ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಖರೀದಿಸಿ; ಪ್ರತಿದಿನ ಪ್ಯಾಕ್ ಮಾಡಿದ ತಿಂಡಿ ಕೊಳ್ಳುವುದನ್ನು ಕಡಿಮೆ ಮಾಡಿ." },
    rent: { en: "Rent is fixed, but check whether you can share the house or find a cheaper one.", kn: "ಬಾಡಿಗೆ ನಿಗದಿತ; ಮನೆ ಹಂಚಿಕೊಳ್ಳಲು ಅಥವಾ ಕಡಿಮೆ ಬಾಡಿಗೆಯ ಮನೆ ಹುಡುಕಲು ಸಾಧ್ಯವೇ ನೋಡಿ." },
    utilities: { en: "Switch off lights and fans when not needed and use LED bulbs.", kn: "ಅಗತ್ಯವಿಲ್ಲದಾಗ ದೀಪ, ಫ್ಯಾನ್ ಆರಿಸಿ; LED ಬಲ್ಬ್ ಬಳಸಿ." },
    farming: { en: "Buy seeds and fertiliser together with other farmers, compare prices, and ask about government subsidies.", kn: "ಬೀಜ, ಗೊಬ್ಬರವನ್ನು ಇತರ ರೈತರೊಂದಿಗೆ ಸೇರಿ ಖರೀದಿಸಿ, ಬೆಲೆ ಹೋಲಿಸಿ, ಸರ್ಕಾರಿ ಸಬ್ಸಿಡಿ ಬಗ್ಗೆ ಕೇಳಿ." },
    health: { en: "Keep a small health fund aside every month and ask about government health schemes.", kn: "ಪ್ರತಿ ತಿಂಗಳು ಸಣ್ಣ ಆರೋಗ್ಯ ನಿಧಿ ಬದಿಗಿಡಿ; ಸರ್ಕಾರಿ ಆರೋಗ್ಯ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ." },
    school: { en: "Ask the school about scholarships, free books and uniforms.", kn: "ಶಾಲೆಯಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿವೇತನ, ಉಚಿತ ಪುಸ್ತಕ, ಸಮವಸ್ತ್ರದ ಬಗ್ಗೆ ಕೇಳಿ." },
    loan: { en: "Pay the EMI on time to avoid penalty, and do not take a new loan before this one is finished.", kn: "ದಂಡ ತಪ್ಪಿಸಲು ಕಂತನ್ನು ಸಮಯಕ್ಕೆ ಕಟ್ಟಿ; ಇದು ಮುಗಿಯುವವರೆಗೆ ಹೊಸ ಸಾಲ ತೆಗೆದುಕೊಳ್ಳಬೇಡಿ." },
    mobile: { en: "A longer recharge plan is usually cheaper per month than a monthly one.", kn: "ದೀರ್ಘಾವಧಿಯ ರೀಚಾರ್ಜ್ ಪ್ಲಾನ್ ಸಾಮಾನ್ಯವಾಗಿ ತಿಂಗಳ ಪ್ಲಾನ್‌ಗಿಂತ ಅಗ್ಗ." },
    travel: { en: "Combine trips, and use bus passes or shared transport.", kn: "ಪ್ರಯಾಣಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸಿ; ಬಸ್ ಪಾಸ್ ಅಥವಾ ಹಂಚಿಕೆ ವಾಹನ ಬಳಸಿ." },
    festival: { en: "Fix a festival budget in advance and save for it a little every month, so you do not need a loan.", kn: "ಹಬ್ಬದ ಬಜೆಟ್ ಮೊದಲೇ ನಿಗದಿ ಮಾಡಿ, ಪ್ರತಿ ತಿಂಗಳು ಸ್ವಲ್ಪ ಉಳಿಸಿ; ಆಗ ಸಾಲ ಬೇಕಾಗುವುದಿಲ್ಲ." },
    shopping: { en: "Wait two days before buying things you do not really need. Many times you will not want them.", kn: "ನಿಜವಾಗಿ ಅಗತ್ಯವಿಲ್ಲದ ವಸ್ತು ಕೊಳ್ಳುವ ಮೊದಲು ಎರಡು ದಿನ ಕಾಯಿರಿ; ಅನೇಕ ಬಾರಿ ಬೇಡವೆನಿಸುತ್ತದೆ." },
    other: { en: "Check what is inside 'Other'. Small unknown spends add up.", kn: "'ಇತರೆ' ಒಳಗೆ ಏನಿದೆ ನೋಡಿ; ಸಣ್ಣ ತಿಳಿಯದ ಖರ್ಚುಗಳು ಸೇರಿ ದೊಡ್ಡದಾಗುತ್ತವೆ." }
  };

  var MONTHS = {
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    kn: ["ಜನವರಿ", "ಫೆಬ್ರವರಿ", "ಮಾರ್ಚ್", "ಏಪ್ರಿಲ್", "ಮೇ", "ಜೂನ್", "ಜುಲೈ", "ಆಗಸ್ಟ್", "ಸೆಪ್ಟೆಂಬರ್", "ಅಕ್ಟೋಬರ್", "ನವೆಂಬರ್", "ಡಿಸೆಂಬರ್"]
  };

  var T = {
    addTitle: { en: "➕ Add income or spending", kn: "➕ ಆದಾಯ ಅಥವಾ ಖರ್ಚು ಸೇರಿಸಿ" },
    expense: { en: "💸 Spending", kn: "💸 ಖರ್ಚು" },
    income: { en: "💰 Income", kn: "💰 ಆದಾಯ" },
    pickCat: { en: "What did you spend on?", kn: "ಯಾವುದಕ್ಕೆ ಖರ್ಚು ಮಾಡಿದಿರಿ?" },
    amount: { en: "Amount (₹)", kn: "ಮೊತ್ತ (₹)" },
    date: { en: "Date", kn: "ದಿನಾಂಕ" },
    note: { en: "Note (optional)", kn: "ಟಿಪ್ಪಣಿ (ಐಚ್ಛಿಕ)" },
    save: { en: "Save", kn: "ಉಳಿಸಿ" },
    warn: { en: "🔒 Do not write bank account numbers, OTP or PIN in the note.", kn: "🔒 ಟಿಪ್ಪಣಿಯಲ್ಲಿ ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆ, OTP ಅಥವಾ ಪಿನ್ ಬರೆಯಬೇಡಿ." },
    local: { en: "Your entries are saved for this phone or computer only. No login is needed.", kn: "ನಿಮ್ಮ ದಾಖಲೆಗಳು ಈ ಫೋನ್ ಅಥವಾ ಕಂಪ್ಯೂಟರ್‌ಗೆ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ. ಲಾಗಿನ್ ಬೇಕಿಲ್ಲ." },
    chooseCat: { en: "Please tap what you spent on.", kn: "ಯಾವುದಕ್ಕೆ ಖರ್ಚು ಎಂದು ಒತ್ತಿ." },
    badAmt: { en: "Please enter an amount more than 0.", kn: "0 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಮೊತ್ತ ಬರೆಯಿರಿ." },
    saved: { en: "✅ Saved!", kn: "✅ ಉಳಿಸಲಾಗಿದೆ!" },
    srvErr: { en: "Could not reach the server. Start it with: node server.js", kn: "ಸರ್ವರ್ ತಲುಪಲಾಗಲಿಲ್ಲ. node server.js ಚಾಲನೆ ಮಾಡಿ." },
    month: { en: "Month", kn: "ತಿಂಗಳು" },
    year: { en: "Year", kn: "ವರ್ಷ" },
    prev: { en: "Previous", kn: "ಹಿಂದಿನ" },
    next: { en: "Next", kn: "ಮುಂದಿನ" },
    inc: { en: "Income", kn: "ಆದಾಯ" },
    spent: { en: "Spent", kn: "ಖರ್ಚು" },
    left: { en: "Left (saved)", kn: "ಉಳಿದದ್ದು" },
    overShort: { en: "Over spent", kn: "ಹೆಚ್ಚು ಖರ್ಚು" },
    where: { en: "Where did the money go?", kn: "ಹಣ ಎಲ್ಲಿಗೆ ಹೋಯಿತು?" },
    legend: { en: "Blue = needs, Yellow = wants", kn: "ನೀಲಿ = ಅಗತ್ಯ, ಹಳದಿ = ಬಯಕೆ" },
    byMonth: { en: "Month by month", kn: "ತಿಂಗಳವಾರು" },
    byMonthLeg: { en: "Green = income, Blue = spent", kn: "ಹಸಿರು = ಆದಾಯ, ನೀಲಿ = ಖರ್ಚು" },
    tips: { en: "💡 Tips to save more", kn: "💡 ಹೆಚ್ಚು ಉಳಿಸಲು ಸಲಹೆಗಳು" },
    listen: { en: "🔊 Listen to the tips", kn: "🔊 ಸಲಹೆಗಳನ್ನು ಕೇಳಿ" },
    noVoice: { en: "This device has no Kannada voice. Please read the tips on screen.", kn: "ಈ ಸಾಧನದಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಇಲ್ಲ. ದಯವಿಟ್ಟು ಸಲಹೆಗಳನ್ನು ಪರದೆಯಲ್ಲಿ ಓದಿ." },
    noSpeech: { en: "This browser cannot read aloud.", kn: "ಈ ಬ್ರೌಸರ್ ಓದಿ ಹೇಳಲಾರದು." },
    entries: { en: "📋 Your entries", kn: "📋 ನಿಮ್ಮ ದಾಖಲೆಗಳು" },
    none: { en: "Nothing added yet. Add your income and spending above.", kn: "ಇನ್ನೂ ಏನೂ ಸೇರಿಸಿಲ್ಲ. ಮೇಲೆ ನಿಮ್ಮ ಆದಾಯ ಮತ್ತು ಖರ್ಚು ಸೇರಿಸಿ." },
    del: { en: "Delete", kn: "ಅಳಿಸಿ" },
    sure: { en: "Delete this entry?", kn: "ಈ ದಾಖಲೆ ಅಳಿಸಬೇಕೇ?" }
  };
  function t(k) { return T[k][lang()]; }
  function rs(n) { return "₹" + Math.round(n).toLocaleString("en-IN"); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  var now = new Date();
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function todayStr() { return now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate()); }

  var st = { view: "month", year: now.getFullYear(), month: now.getMonth(), type: "expense", cat: "", rows: [], loaded: false, failed: false };
  var draft = { amount: "", note: "", date: todayStr() };

  function load(cb) {
    fetch("/api/tracker/" + encodeURIComponent(browserId) + "?year=" + st.year)
      .then(function (r) { return r.json(); })
      .then(function (rows) { st.rows = Array.isArray(rows) ? rows : []; st.loaded = true; st.failed = false; cb && cb(); })
      .catch(function () { st.failed = true; st.loaded = true; cb && cb(); });
  }

  /* ---------- calculations ---------- */
  function sumFor(rows) {
    var o = { income: 0, spent: 0, needs: 0, wants: 0, cats: {} };
    rows.forEach(function (r) {
      if (r.kind === "income") { o.income += r.amount; return; }
      o.spent += r.amount;
      o.cats[r.category] = (o.cats[r.category] || 0) + r.amount;
      if (catOf(r.category).need) o.needs += r.amount; else o.wants += r.amount;
    });
    return o;
  }
  function monthKey(y, m) { return y + "-" + pad(m + 1); }
  function rowsOfMonth(y, m) { var k = monthKey(y, m); return st.rows.filter(function (r) { return r.spent_on.slice(0, 7) === k; }); }
  function rowsOfYear(y) { return st.rows.filter(function (r) { return r.spent_on.slice(0, 4) === String(y); }); }
  function currentRows() { return st.view === "month" ? rowsOfMonth(st.year, st.month) : rowsOfYear(st.year); }

  /* ---------- tips ---------- */
  function tipsFor(sum, rows) {
    var L = lang(), tips = [];
    function add(cls, en, kn) { tips.push({ cls: cls, text: L === "kn" ? kn : en }); }
    var I = sum.income, E = sum.spent, left = I - E;
    var per = st.view === "month" ? { en: "this month", kn: "ಈ ತಿಂಗಳು" } : { en: "this year", kn: "ಈ ವರ್ಷ" };

    if (!rows.length) { add("info", "Add your income and spending to see tips for you.", "ನಿಮಗಾಗಿ ಸಲಹೆ ನೋಡಲು ನಿಮ್ಮ ಆದಾಯ ಮತ್ತು ಖರ್ಚು ಸೇರಿಸಿ."); return tips; }
    if (I === 0) { add("info", "You have not added any income " + per.en + ". Add it (use the Income button) so we can compare.", per.kn + " ಆದಾಯ ಸೇರಿಸಿಲ್ಲ. ಹೋಲಿಸಲು ಆದಾಯ ಬಟನ್ ಒತ್ತಿ ಸೇರಿಸಿ."); }

    if (I > 0) {
      if (E > I) {
        add("bad", "You spent " + rs(E - I) + " more than you earned " + per.en + ". Cut your wants first and try not to borrow.", per.kn + " ನೀವು ಗಳಿಸಿದ್ದಕ್ಕಿಂತ " + rs(E - I) + " ಹೆಚ್ಚು ಖರ್ಚು ಮಾಡಿದ್ದೀರಿ. ಮೊದಲು ಬಯಕೆಗಳ ಖರ್ಚು ಕಡಿಮೆ ಮಾಡಿ, ಸಾಲ ಮಾಡಬೇಡಿ.");
      } else {
        var pct = Math.round(left / I * 100);
        if (pct >= 20) add("good", "Very good! You saved " + rs(left) + " (" + pct + "% of income). Put it in a bank or RD, not in the house.", "ಬಹಳ ಒಳ್ಳೆಯದು! ನೀವು " + rs(left) + " (ಆದಾಯದ " + pct + "%) ಉಳಿಸಿದ್ದೀರಿ. ಅದನ್ನು ಮನೆಯಲ್ಲಿ ಅಲ್ಲ, ಬ್ಯಾಂಕ್ ಅಥವಾ RD ನಲ್ಲಿ ಇಡಿ.");
        else add("info", "You saved " + pct + "% of income (" + rs(left) + "). Try to reach 20% (" + rs(I * 0.2) + "). You need " + rs(I * 0.2 - left) + " more.", "ನೀವು ಆದಾಯದ " + pct + "% (" + rs(left) + ") ಉಳಿಸಿದ್ದೀರಿ. 20% (" + rs(I * 0.2) + ") ತಲುಪಲು ಪ್ರಯತ್ನಿಸಿ. ಇನ್ನೂ " + rs(I * 0.2 - left) + " ಬೇಕು.");
      }
      var wp = Math.round(sum.wants / I * 100), np = Math.round(sum.needs / I * 100);
      if (wp > 30) add("info", "Wants (festivals, shopping, other) are " + wp + "% of income. The limit is 30%. Try to cut about " + rs(sum.wants - I * 0.3) + ".", "ಬಯಕೆಗಳ ಖರ್ಚು (ಹಬ್ಬ, ಶಾಪಿಂಗ್, ಇತರೆ) ಆದಾಯದ " + wp + "% ಇದೆ. ಮಿತಿ 30%. ಸುಮಾರು " + rs(sum.wants - I * 0.3) + " ಕಡಿಮೆ ಮಾಡಲು ಪ್ರಯತ್ನಿಸಿ.");
      if (np > 50) add("info", "Needs are " + np + "% of income (the rule says 50%). Check your bills and try to reduce loans.", "ಅಗತ್ಯ ಖರ್ಚು ಆದಾಯದ " + np + "% ಇದೆ (ನಿಯಮ 50%). ಬಿಲ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಸಾಲ ಕಡಿಮೆ ಮಾಡಿ.");
      var loan = sum.cats.loan || 0;
      if (loan / I > 0.3) add("bad", "Loan EMI is " + Math.round(loan / I * 100) + "% of your income. That is high. Avoid any new loan.", "ಸಾಲದ ಕಂತು ನಿಮ್ಮ ಆದಾಯದ " + Math.round(loan / I * 100) + "% ಇದೆ. ಇದು ಹೆಚ್ಚು. ಹೊಸ ಸಾಲ ಬೇಡ.");
    }

    // biggest category
    var top = null;
    Object.keys(sum.cats).forEach(function (c) { if (!top || sum.cats[c] > sum.cats[top]) top = c; });
    if (top && E > 0) {
      var c = catOf(top), share = Math.round(sum.cats[top] / E * 100);
      add("info", "Biggest spending: " + c.en + " " + rs(sum.cats[top]) + " (" + share + "% of spending). " + ADVICE[top].en, "ಅತಿ ಹೆಚ್ಚು ಖರ್ಚು: " + c.kn + " " + rs(sum.cats[top]) + " (ಖರ್ಚಿನ " + share + "%). " + ADVICE[top].kn);
    }

    if (st.view === "month") {
      var py = st.month === 0 ? st.year - 1 : st.year, pm = st.month === 0 ? 11 : st.month - 1;
      var prev = sumFor(rowsOfMonth(py, pm));
      if (prev.spent > 0 && E > 0) {
        var diff = E - prev.spent;
        if (diff > prev.spent * 0.1) add("info", "You spent " + rs(diff) + " more than last month.", "ಕಳೆದ ತಿಂಗಳಿಗಿಂತ " + rs(diff) + " ಹೆಚ್ಚು ಖರ್ಚು ಮಾಡಿದ್ದೀರಿ.");
        else if (diff < -prev.spent * 0.1) add("good", "Well done! You spent " + rs(-diff) + " less than last month.", "ಚೆನ್ನಾಗಿದೆ! ಕಳೆದ ತಿಂಗಳಿಗಿಂತ " + rs(-diff) + " ಕಡಿಮೆ ಖರ್ಚು ಮಾಡಿದ್ದೀರಿ.");
        var worst = null, wd = 0;
        Object.keys(sum.cats).forEach(function (k) { var d = sum.cats[k] - (prev.cats[k] || 0); if (d > wd) { wd = d; worst = k; } });
        if (worst && wd > 0 && (prev.cats[worst] || 0) > 0) add("info", catOf(worst).en + " went up by " + rs(wd) + " compared to last month.", catOf(worst).kn + " ಕಳೆದ ತಿಂಗಳಿಗಿಂತ " + rs(wd) + " ಹೆಚ್ಚಾಗಿದೆ.");
      }
    } else {
      var hi = -1, hv = 0;
      for (var m = 0; m < 12; m++) { var s = sumFor(rowsOfMonth(st.year, m)).spent; if (s > hv) { hv = s; hi = m; } }
      if (hi >= 0) add("info", "Your highest spending month was " + MONTHS.en[hi] + " (" + rs(hv) + ").", "ಅತಿ ಹೆಚ್ಚು ಖರ್ಚಿನ ತಿಂಗಳು " + MONTHS.kn[hi] + " (" + rs(hv) + ").");
    }

    if (left > 0) add("info", "Tip: move your savings to the bank on the day money comes in. Save first, spend the rest.", "ಸಲಹೆ: ಹಣ ಬಂದ ದಿನವೇ ಉಳಿತಾಯವನ್ನು ಬ್ಯಾಂಕ್‌ಗೆ ಹಾಕಿ. ಮೊದಲು ಉಳಿಸಿ, ಉಳಿದದ್ದನ್ನು ಖರ್ಚು ಮಾಡಿ.");
    return tips;
  }

  /* ---------- rendering ---------- */
  var formEl = document.createElement("div"), viewEl = document.createElement("div");
  app.innerHTML = ""; app.appendChild(formEl); app.appendChild(viewEl);

  function renderForm() {
    var L = lang(), isInc = st.type === "income";
    var h = '<section class="tk-card"><h2>' + t("addTitle") + '</h2>' +
      '<div class="tk-types"><button type="button" data-type="expense" class="' + (!isInc ? "on" : "") + '">' + t("expense") + '</button>' +
      '<button type="button" data-type="income" class="inc ' + (isInc ? "on" : "") + '">' + t("income") + '</button></div>';
    if (!isInc) {
      h += '<p class="tk-note" style="margin:0 0 8px"><b>' + t("pickCat") + '</b></p><div class="tk-cats">';
      CATS.forEach(function (c) { h += '<button type="button" class="tk-cat' + (st.cat === c.id ? " on" : "") + '" data-cat="' + c.id + '"><span>' + c.icon + '</span>' + c[L] + '</button>'; });
      h += '</div>';
    }
    h += '<div class="tk-row">' +
      '<div class="tk-field"><label for="tk-amt">' + t("amount") + '</label><input id="tk-amt" type="number" inputmode="numeric" min="1" max="10000000" value="' + esc(draft.amount) + '"></div>' +
      '<div class="tk-field"><label for="tk-date">' + t("date") + '</label><input id="tk-date" type="date" value="' + esc(draft.date) + '"></div>' +
      '<div class="tk-field"><label for="tk-note">' + t("note") + '</label><input id="tk-note" type="text" maxlength="60" value="' + esc(draft.note) + '"></div>' +
      '<button type="button" class="tk-save" id="tk-save">' + t("save") + '</button></div>' +
      '<div class="tk-msg" id="tk-msg" role="status"></div>' +
      '<div class="tk-warn">' + t("warn") + '</div><p class="tk-note">' + t("local") + '</p></section>';
    formEl.innerHTML = h;
  }

  function msg(text, cls) { var m = document.getElementById("tk-msg"); if (m) { m.textContent = text; m.className = "tk-msg " + (cls || ""); } }

  function barsHtml(sum) {
    var L = lang(), keys = Object.keys(sum.cats).sort(function (a, b) { return sum.cats[b] - sum.cats[a]; });
    if (!keys.length) return '<p class="tk-empty">' + t("none") + '</p>';
    var max = sum.cats[keys[0]], h = '<div class="tk-bars">';
    keys.forEach(function (k) {
      var c = catOf(k);
      h += '<div class="tk-bar"><div>' + c.icon + " " + c[L] + '</div><div class="track"><div class="fill' + (c.need ? "" : " want") + '" style="width:' + Math.max(3, Math.round(sum.cats[k] / max * 100)) + '%"></div></div><div class="amt">' + rs(sum.cats[k]) + '</div></div>';
    });
    return h + '</div><div class="tk-legend"><i></i>' + t("legend").split(",")[0] + '<i class="w"></i>' + t("legend").split(",")[1].trim() + '</div>';
  }

  function monthsHtml() {
    var L = lang(), data = [], max = 1;
    for (var m = 0; m < 12; m++) { var s = sumFor(rowsOfMonth(st.year, m)); data.push(s); max = Math.max(max, s.income, s.spent); }
    var h = '<div class="tk-months">';
    data.forEach(function (s, i) {
      h += '<div class="tk-mcol" title="' + MONTHS[L][i] + ': ' + rs(s.income) + ' / ' + rs(s.spent) + '"><div class="pair"><i class="a" style="height:' + Math.round(s.income / max * 100) + '%"></i><i class="b" style="height:' + Math.round(s.spent / max * 100) + '%"></i></div>' + MONTHS[L][i].slice(0, L === "kn" ? 3 : 3) + '</div>';
    });
    return h + '</div><div class="tk-legend">' + t("byMonthLeg") + '</div>';
  }

  var lastTips = [];
  function renderView() {
    var L = lang();
    if (st.failed) { viewEl.innerHTML = '<section class="tk-card"><div class="tk-msg err">' + t("srvErr") + '</div></section>'; return; }
    var rows = currentRows(), sum = sumFor(rows), left = sum.income - sum.spent;
    var label = st.view === "month" ? MONTHS[L][st.month] + " " + st.year : String(st.year);
    var h = '<section class="tk-card"><div class="tk-tabs">' +
      '<div class="tk-seg"><button type="button" data-view="month" class="' + (st.view === "month" ? "on" : "") + '">' + t("month") + '</button><button type="button" data-view="year" class="' + (st.view === "year" ? "on" : "") + '">' + t("year") + '</button></div>' +
      '<div class="tk-nav"><button type="button" data-go="-1" aria-label="' + t("prev") + '">◀</button><b>' + label + '</b><button type="button" data-go="1" aria-label="' + t("next") + '">▶</button></div></div>' +
      '<div class="tk-sum" style="margin-top:16px">' +
      '<div class="tk-box inc"><small>' + t("inc") + '</small><b>' + rs(sum.income) + '</b></div>' +
      '<div class="tk-box out"><small>' + t("spent") + '</small><b>' + rs(sum.spent) + '</b></div>' +
      '<div class="tk-box left' + (left < 0 ? " neg" : "") + '"><small>' + (left < 0 ? t("overShort") : t("left")) + '</small><b>' + rs(Math.abs(left)) + '</b></div></div></section>';

    h += '<section class="tk-card"><h2>🥧 ' + t("where") + '</h2>' + barsHtml(sum) + '</section>';
    if (st.view === "year") h += '<section class="tk-card"><h2>📅 ' + t("byMonth") + '</h2>' + monthsHtml() + '</section>';

    lastTips = tipsFor(sum, rows);
    h += '<section class="tk-card"><h2>' + t("tips") + '</h2><div class="tk-tips">';
    lastTips.forEach(function (x) { h += '<div class="tk-tip ' + x.cls + '">' + esc(x.text) + '</div>'; });
    h += '</div><button type="button" class="tk-listen" id="tk-listen">' + t("listen") + '</button><div class="tk-msg" id="tk-vmsg"></div></section>';

    h += '<section class="tk-card"><h2>' + t("entries") + '</h2>';
    if (!rows.length) h += '<p class="tk-empty">' + t("none") + '</p>';
    else {
      h += '<table class="tk-list">';
      rows.slice(0, 200).forEach(function (r) {
        var isInc = r.kind === "income", c = isInc ? { icon: "💰", en: "Income", kn: "ಆದಾಯ" } : catOf(r.category);
        h += '<tr><td>' + r.spent_on.slice(8, 10) + '/' + r.spent_on.slice(5, 7) + '</td><td>' + c.icon + ' ' + c[L] + (r.note ? '<br><small>' + esc(r.note) + '</small>' : '') + '</td>' +
          '<td class="r ' + (isInc ? "inc" : "") + '">' + (isInc ? "+" : "−") + rs(r.amount) + '</td>' +
          '<td><button type="button" class="tk-del" data-del="' + r.id + '" aria-label="' + t("del") + '">🗑</button></td></tr>';
      });
      h += '</table>';
    }
    viewEl.innerHTML = h + '</section>';
  }

  function renderAll() { renderForm(); renderView(); }

  /* ---------- reading aloud ---------- */
  function listen() {
    var vm = document.getElementById("tk-vmsg"); if (vm) vm.textContent = "";
    var s = window.speechSynthesis;
    if (!s) { if (vm) vm.textContent = t("noSpeech"); return; }
    s.cancel();
    var L = lang(), voices = s.getVoices() || [], v = null;
    voices.forEach(function (x) { if ((x.lang || "").toLowerCase().replace("_", "-").indexOf(L) === 0 && !v) v = x; });
    if (L === "kn" && !v) { if (vm) vm.textContent = t("noVoice"); return; }
    var text = lastTips.map(function (x) { return x.text; }).join(". ").replace(/₹/g, L === "kn" ? "ರೂಪಾಯಿ " : "rupees ");
    var u = new SpeechSynthesisUtterance(text);
    u.lang = L === "kn" ? "kn-IN" : "en-IN"; if (v) u.voice = v; u.rate = 0.92;
    try { s.speak(u); } catch (e) { if (vm) vm.textContent = t("noSpeech"); }
  }

  /* ---------- events ---------- */
  function readDraft() {
    var a = document.getElementById("tk-amt"), d = document.getElementById("tk-date"), n = document.getElementById("tk-note");
    if (a) draft.amount = a.value; if (d) draft.date = d.value; if (n) draft.note = n.value;
  }

  formEl.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.type) { readDraft(); st.type = b.dataset.type; renderForm(); return; }
    if (b.dataset.cat) { readDraft(); st.cat = b.dataset.cat; renderForm(); var a = document.getElementById("tk-amt"); if (a) a.focus(); return; }
    if (b.id === "tk-save") save();
  });
  formEl.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.tagName === "INPUT") { e.preventDefault(); save(); } });

  function save() {
    readDraft();
    var amount = Math.round(Number(draft.amount));
    if (st.type === "expense" && !st.cat) { msg(t("chooseCat"), "err"); return; }
    if (!(amount > 0)) { msg(t("badAmt"), "err"); return; }
    var body = { browserId: browserId, kind: st.type, category: st.cat, amount: amount, note: draft.note, date: draft.date || todayStr() };
    fetch("/api/tracker", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok) { msg(res.j.error || t("srvErr"), "err"); return; }
        // jump to the month of the entry so the person sees it
        var y = parseInt(body.date.slice(0, 4), 10), m = parseInt(body.date.slice(5, 7), 10) - 1;
        draft.amount = ""; draft.note = ""; st.cat = "";
        var needReload = (y !== st.year);
        st.year = y; if (st.view === "month") st.month = m;
        load(function () { renderAll(); msg(t("saved"), "ok"); });
      })
      .catch(function () { msg(t("srvErr"), "err"); });
  }

  viewEl.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.view) { st.view = b.dataset.view; renderView(); return; }
    if (b.dataset.go) {
      var d = parseInt(b.dataset.go, 10), oldYear = st.year;
      if (st.view === "month") { st.month += d; if (st.month < 0) { st.month = 11; st.year--; } if (st.month > 11) { st.month = 0; st.year++; } }
      else st.year += d;
      if (st.year !== oldYear) load(renderView); else renderView();
      return;
    }
    if (b.dataset.del) {
      if (!window.confirm(t("sure"))) return;
      fetch("/api/tracker/" + encodeURIComponent(browserId) + "/" + encodeURIComponent(b.dataset.del), { method: "DELETE" })
        .then(function () { load(renderView); }).catch(function () { st.failed = true; renderView(); });
      return;
    }
    if (b.id === "tk-listen") listen();
  });

  // follow the language button
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest(".lang-btn")) window.setTimeout(function () { readDraft(); renderAll(); }, 60);
  });

  renderForm();
  load(renderView);
})();
