// MoneyMate - extra polish (animations and small interactive bits).
// This file does NOT change the language switcher, calculator, votes or feedback.
// If it fails to load, the website still works exactly as before.
(function () {
  document.documentElement.classList.add("js");

  function lang() {
    return (typeof currentLang !== "undefined") ? currentLang : "en";
  }

  // ---------- 1. Navbar: highlight current page, glass shadow, phone menu ----------
  var navbar = document.querySelector(".navbar");
  var navLinks = document.querySelector(".nav-links");
  var here = location.pathname.split("/").pop() || "index.html";

  // Add the Tracker link to the menu on pages that do not have it yet
  if (navLinks && !navLinks.querySelector('a[href="tracker.html"]')) {
    var tl = document.createElement("a");
    tl.href = "tracker.html";
    tl.setAttribute("data-kn", "ಖರ್ಚು ಟ್ರ್ಯಾಕರ್");
    tl.textContent = "Tracker";
    var fraudLink = navLinks.querySelector('a[href="fraud.html"]');
    navLinks.insertBefore(tl, fraudLink || null);
  }

  document.querySelectorAll(".nav-links a").forEach(function (a) {
    if (a.getAttribute("href") === here) {
      a.classList.add("active");
      a.setAttribute("aria-current", "page");
    }
  });

  if (navbar && navLinks) {
    var toggle = document.createElement("button");
    toggle.className = "nav-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Menu");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "☰";
    navbar.insertBefore(toggle, navLinks);

    toggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      toggle.textContent = open ? "✕" : "☰";
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // ---------- 2. Scroll progress bar, shadow and back-to-top ----------
  var bar = document.createElement("div");
  bar.className = "scroll-progress";
  document.body.appendChild(bar);

  var topBtn = document.createElement("button");
  topBtn.className = "to-top";
  topBtn.type = "button";
  topBtn.setAttribute("aria-label", "Back to top");
  topBtn.textContent = "↑";
  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.body.appendChild(topBtn);

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    if (navbar) navbar.classList.toggle("scrolled", y > 10);
    topBtn.classList.toggle("show", y > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- 3. Reveal sections smoothly as you scroll ----------
  var targets = document.querySelectorAll(
    ".intro, .card, .step, .tip-card, .topic, .member, .vote-box"
  );

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add("in");
        io.unobserve(el);
        // remove the helper classes afterwards so hover effects stay snappy
        setTimeout(function () {
          el.classList.remove("reveal", "in");
        }, 900);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    targets.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = ((i % 4) * 70) + "ms";
      io.observe(el);
    });
  }

  // ---------- 4. Cards: soft glow follows the finger or mouse ----------
  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  // ---------- 5. Home page: "Did you know?" tips ----------
  var tipText = document.getElementById("tip-text");
  var tipBtn = document.getElementById("tip-next");
  var tipDots = document.getElementById("tip-dots");

  var tips = [
    { en: "A real bank NEVER asks for your PIN or OTP on a phone call.",
      kn: "ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಫೋನ್ ಕರೆಯಲ್ಲಿ ನಿಮ್ಮ ಪಿನ್ ಅಥವಾ ಒಟಿಪಿ ಎಂದಿಗೂ ಕೇಳುವುದಿಲ್ಲ." },
    { en: "You never need a PIN to RECEIVE money on UPI.",
      kn: "ಯುಪಿಐ ನಲ್ಲಿ ಹಣ ಸ್ವೀಕರಿಸಲು ಎಂದಿಗೂ ಪಿನ್ ಬೇಕಿಲ್ಲ." },
    { en: "Even ₹50 saved every week becomes ₹2,600 in one year.",
      kn: "ವಾರಕ್ಕೆ ₹50 ಉಳಿಸಿದರೂ ಒಂದು ವರ್ಷದಲ್ಲಿ ₹2,600 ಆಗುತ್ತದೆ." },
    { en: "Good budget rule: 50% needs, 30% wants, 20% savings.",
      kn: "ಒಳ್ಳೆಯ ಬಜೆಟ್ ನಿಯಮ: ಅಗತ್ಯಗಳಿಗೆ 50%, ಬಯಕೆಗಳಿಗೆ 30%, ಉಳಿತಾಯಕ್ಕೆ 20%." },
    { en: "Cheated online? Call 1930 at once. Quick action helps get money back.",
      kn: "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಮೋಸ ಹೋದರೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ. ಬೇಗ ದೂರು ನೀಡಿದರೆ ಹಣ ವಾಪಸ್ ಸಿಗುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚು." }
  ];
  var tipIndex = 0;

  function showTip(animate) {
    if (!tipText) return;
    function set() {
      tipText.textContent = tips[tipIndex][lang()];
      if (tipDots) {
        Array.prototype.forEach.call(tipDots.children, function (d, i) {
          d.classList.toggle("on", i === tipIndex);
        });
      }
      tipText.classList.remove("swap");
    }
    if (animate) {
      tipText.classList.add("swap");
      setTimeout(set, 250);
    } else {
      set();
    }
  }

  if (tipText) {
    if (tipDots) {
      tips.forEach(function () { tipDots.appendChild(document.createElement("span")); });
    }
    showTip(false);
    if (tipBtn) {
      tipBtn.addEventListener("click", function () {
        tipIndex = (tipIndex + 1) % tips.length;
        showTip(true);
      });
    }
    setInterval(function () {
      tipIndex = (tipIndex + 1) % tips.length;
      showTip(true);
    }, 8000);
  }

  // ---------- 6. Savings page: tap the 50 / 30 / 20 bar ----------
  var ruleDetail = document.getElementById("rule-detail");
  var ruleSegs = document.querySelectorAll(".rule-seg");
  var ruleCurrent = "";

  var rules = {
    needs: {
      en: "🥣 <b>50% for Needs.</b> Food, rent, electricity, medicine, school fees and farm costs come first. If you earn ₹10,000, that is ₹5,000.",
      kn: "🥣 <b>ಅಗತ್ಯಗಳಿಗೆ 50%.</b> ಆಹಾರ, ಬಾಡಿಗೆ, ವಿದ್ಯುತ್, ಔಷಧಿ, ಶಾಲಾ ಶುಲ್ಕ ಮತ್ತು ಕೃಷಿ ವೆಚ್ಚ ಮೊದಲು. ₹10,000 ಗಳಿಸಿದರೆ ಅದು ₹5,000."
    },
    wants: {
      en: "🎁 <b>30% for Wants.</b> Nice-to-have things like new clothes, eating out and function spending. If you earn ₹10,000, that is ₹3,000.",
      kn: "🎁 <b>ಬಯಕೆಗಳಿಗೆ 30%.</b> ಹೊಸ ಬಟ್ಟೆ, ಹೊರಗೆ ಊಟ ಮತ್ತು ಸಮಾರಂಭದ ಖರ್ಚಿನಂತಹ ಇದ್ದರೆ ಚೆನ್ನ ಎನಿಸುವ ವಿಷಯಗಳು. ₹10,000 ಗಳಿಸಿದರೆ ಅದು ₹3,000."
    },
    save: {
      en: "🐖 <b>20% for Savings.</b> Put this in your bank account as soon as money comes in. If you earn ₹10,000, that is ₹2,000 every month.",
      kn: "🐖 <b>ಉಳಿತಾಯಕ್ಕೆ 20%.</b> ಹಣ ಬಂದ ತಕ್ಷಣ ಇದನ್ನು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯಲ್ಲಿಡಿ. ₹10,000 ಗಳಿಸಿದರೆ ಪ್ರತಿ ತಿಂಗಳು ₹2,000."
    }
  };

  function showRule() {
    if (!ruleDetail) return;
    if (!ruleCurrent) {
      ruleDetail.textContent = (lang() === "kn")
        ? "👆 ಹೆಚ್ಚು ತಿಳಿಯಲು ಮೇಲಿನ ಯಾವುದೇ ಬಣ್ಣದ ಭಾಗವನ್ನು ಒತ್ತಿ."
        : "👆 Tap any coloured part above to learn more.";
      return;
    }
    ruleDetail.innerHTML = rules[ruleCurrent][lang()];
  }

  ruleSegs.forEach(function (seg) {
    seg.addEventListener("click", function () {
      ruleCurrent = seg.getAttribute("data-rule");
      ruleSegs.forEach(function (s) { s.classList.toggle("on", s === seg); });
      showRule();
    });
  });
  showRule();

  // ---------- 6b. Fraud page: videos (click to play, checked automatically) ----------
  var videoSections = document.querySelectorAll(".topic.has-video");

  function refreshVideoLayout() {
    // two columns only if at least one video in the section is still visible
    videoSections.forEach(function (sec) {
      var shown = Array.prototype.some.call(
        sec.querySelectorAll(".video-box"),
        function (b) { return !b.hasAttribute("hidden"); }
      );
      sec.classList.toggle("with-videos", shown);
    });
  }

  document.querySelectorAll(".video-box").forEach(function (box) {
    var id = box.getAttribute("data-yt");
    var playBtn = box.querySelector(".video-play");

    // Click: replace the picture with the real player (loads only when asked)
    if (playBtn) {
      playBtn.addEventListener("click", function () {
        var frame = document.createElement("iframe");
        frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
        frame.title = "Video";
        frame.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen";
        frame.setAttribute("allowfullscreen", "");
        frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        playBtn.replaceWith(frame);
      });
    }

    // Ask YouTube if this video still exists and can be embedded.
    // Removed (404) or embedding-off (401 / 403) videos are hidden automatically.
    // If the person is offline, the video simply stays and "Watch on YouTube" is there.
    if (window.fetch) {
      fetch("https://www.youtube.com/oembed?format=json&url=" +
            encodeURIComponent("https://www.youtube.com/watch?v=" + id))
        .then(function (r) {
          if (r.status === 401 || r.status === 403 || r.status === 404) {
            box.setAttribute("hidden", "");
            refreshVideoLayout();
            return null;
          }
          return r.ok ? r.json() : null;
        })
        .then(function (info) {
          if (!info) return;
          var ch = box.querySelector(".video-channel");
          if (ch && info.author_name) {
            ch.textContent = ((typeof currentLang !== "undefined" && currentLang === "kn")
              ? "ಚಾನೆಲ್: " : "Channel: ") + info.author_name;
            ch.setAttribute("data-name", info.author_name);
          }
        })
        .catch(function () {});
    }
  });
  refreshVideoLayout();

  // ---------- 7. Keep our texts in the right language ----------
  var langBtn = document.querySelector(".lang-btn");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      setTimeout(function () {
        showTip(false);
        showRule();
        document.querySelectorAll(".video-channel[data-name]").forEach(function (ch) {
          ch.textContent = (lang() === "kn" ? "ಚಾನೆಲ್: " : "Channel: ") + ch.getAttribute("data-name");
        });
      }, 60);
    });
  }
})();

/* Load the chat helper on every page */
(function () {
  var s = document.createElement("script");
  s.src = "chatbot.js";
  s.defer = true;
  document.body.appendChild(s);
})();
