/* MoneyMate helper chatbot
   - Pre-written answers (no AI, no internet, no API key)
   - English + Kannada (follows the site language button)
   - Reads answers aloud (speechSynthesis) and listens (SpeechRecognition)
   Loaded automatically by enhance.js on every page. */
(function () {
  "use strict";
  if (window.__mmChat) return;
  window.__mmChat = true;

  /* ---------- Knowledge base ---------- */
  // k = keywords (lowercase English or Kannada word-parts), q = question chip text, a = answer
  var KB = [
    {
      id: "hello", chip: false,
      k: ["hello", "hi ", "hey", "namaste", "namaskara", "good morning", "ನಮಸ್ಕಾರ", "ಹಲೋ", "ಹಾಯ್"],
      a: { en: "Hello! 👋 I am the MoneyMate helper. Ask me about banks, savings, UPI, or how to stay safe from fraud. Tap a question below or type your own.",
           kn: "ನಮಸ್ಕಾರ! 👋 ನಾನು ಮನಿಮೇಟ್ ಸಹಾಯಕ. ಬ್ಯಾಂಕ್, ಉಳಿತಾಯ, UPI ಅಥವಾ ಮೋಸದಿಂದ ಹೇಗೆ ಸುರಕ್ಷಿತವಾಗಿರುವುದು ಎಂದು ಕೇಳಿ. ಕೆಳಗಿನ ಪ್ರಶ್ನೆ ಒತ್ತಿ ಅಥವಾ ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ." }
    },
    {
      id: "thanks", chip: false,
      k: ["thank", "thanks", "ok thanks", "ಧನ್ಯವಾದ", "ಥ್ಯಾಂಕ್ಸ್"],
      a: { en: "You are welcome! 😊 Ask me anything else about money or banking.",
           kn: "ಸ್ವಾಗತ! 😊 ಹಣ ಅಥವಾ ಬ್ಯಾಂಕಿಂಗ್ ಬಗ್ಗೆ ಇನ್ನೇನಾದರೂ ಕೇಳಿ." }
    },
    {
      id: "bank", chip: { en: "What is a bank?", kn: "ಬ್ಯಾಂಕ್ ಎಂದರೇನು?" },
      k: ["what is a bank", "what is bank", "why bank", "use of bank", "ಬ್ಯಾಂಕ್ ಎಂದರೇನು", "ಬ್ಯಾಂಕ್ ಅಂದರೆ", "ಬ್ಯಾಂಕ್ ಯಾಕೆ"],
      a: { en: "A bank is a safe place to keep your money. It also gives loans, lets you send money, and pays you interest on your savings. Money in a bank is safer than cash at home, which can be lost, stolen or burnt.",
           kn: "ಬ್ಯಾಂಕ್ ನಿಮ್ಮ ಹಣವನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಡುವ ಸ್ಥಳ. ಇಲ್ಲಿ ಸಾಲ ಸಿಗುತ್ತದೆ, ಹಣ ಕಳುಹಿಸಬಹುದು, ಉಳಿತಾಯಕ್ಕೆ ಬಡ್ಡಿಯೂ ಸಿಗುತ್ತದೆ. ಮನೆಯಲ್ಲಿರುವ ನಗದು ಕಳೆದುಹೋಗಬಹುದು, ಕಳ್ಳತನ ಅಥವಾ ಬೆಂಕಿಗೆ ಒಳಗಾಗಬಹುದು; ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಹೆಚ್ಚು ಸುರಕ್ಷಿತ." }
    },
    {
      id: "open", chip: { en: "How do I open a bank account?", kn: "ಬ್ಯಾಂಕ್ ಖಾತೆ ಹೇಗೆ ತೆರೆಯುವುದು?" },
      k: ["open account", "open a bank", "open bank", "new account", "start account", "opening", "ಖಾತೆ ತೆರೆ", "ಖಾತೆ ಹೇಗೆ", "ತೆರೆಯುವುದು", "ಖಾತೆ ಆರಂಭ", "ಖಾತೆ ಮಾಡ"],
      a: { en: "To open an account, visit a bank branch with: 1) Aadhaar card, 2) a passport-size photo, 3) PAN card or Form 60 if you have no PAN, and 4) your mobile number. Fill the form, give your signature or thumb impression, and the bank completes KYC. Ask for a Jan Dhan or zero-balance account if you want no minimum balance.",
           kn: "ಖಾತೆ ತೆರೆಯಲು ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಹೋಗಿ. ತೆಗೆದುಕೊಂಡು ಹೋಗಿ: 1) ಆಧಾರ್ ಕಾರ್ಡ್, 2) ಪಾಸ್‌ಪೋರ್ಟ್ ಗಾತ್ರದ ಫೋಟೋ, 3) ಪ್ಯಾನ್ ಕಾರ್ಡ್ (ಇಲ್ಲದಿದ್ದರೆ ಫಾರ್ಮ್ 60), 4) ಮೊಬೈಲ್ ನಂಬರ್. ಫಾರ್ಮ್ ತುಂಬಿ ಸಹಿ ಅಥವಾ ಹೆಬ್ಬೆರಳಿನ ಗುರುತು ಕೊಡಿ; ಬ್ಯಾಂಕ್ KYC ಪೂರ್ಣಗೊಳಿಸುತ್ತದೆ. ಕನಿಷ್ಠ ಬ್ಯಾಲೆನ್ಸ್ ಬೇಡವಾದರೆ ಜನ್‌ಧನ್ ಅಥವಾ ಶೂನ್ಯ ಬ್ಯಾಲೆನ್ಸ್ ಖಾತೆ ಕೇಳಿ." }
    },
    {
      id: "types", chip: false,
      k: ["type of account", "types of account", "savings account", "current account", "difference between", "ಖಾತೆಯ ವಿಧ", "ಖಾತೆ ಪ್ರಕಾರ", "ಉಳಿತಾಯ ಖಾತೆ", "ಚಾಲ್ತಿ ಖಾತೆ"],
      a: { en: "Savings account: for ordinary people, you earn a little interest. Current account: for shops and businesses with many daily transactions, no interest. Fixed Deposit (FD): you lock money for a fixed time and get higher interest. Recurring Deposit (RD): you put a small fixed amount every month.",
           kn: "ಉಳಿತಾಯ ಖಾತೆ: ಸಾಮಾನ್ಯ ಜನರಿಗೆ, ಸ್ವಲ್ಪ ಬಡ್ಡಿ ಸಿಗುತ್ತದೆ. ಚಾಲ್ತಿ ಖಾತೆ: ಅಂಗಡಿ, ವ್ಯಾಪಾರಕ್ಕೆ, ದಿನವೂ ಹೆಚ್ಚು ವ್ಯವಹಾರ, ಬಡ್ಡಿ ಇಲ್ಲ. ಸ್ಥಿರ ಠೇವಣಿ (FD): ನಿಗದಿತ ಸಮಯಕ್ಕೆ ಹಣ ಇಟ್ಟರೆ ಹೆಚ್ಚು ಬಡ್ಡಿ. ಆವರ್ತಕ ಠೇವಣಿ (RD): ಪ್ರತಿ ತಿಂಗಳು ಸಣ್ಣ ನಿಗದಿತ ಮೊತ್ತ ಕಟ್ಟುವುದು." }
    },
    {
      id: "jandhan", chip: { en: "What is Jan Dhan account?", kn: "ಜನ್‌ಧನ್ ಖಾತೆ ಎಂದರೇನು?" },
      k: ["jan dhan", "jandhan", "pmjdy", "zero balance", "no minimum", "ಜನ್ ಧನ್", "ಜನ್‌ಧನ್", "ಜನಧನ", "ಶೂನ್ಯ ಬ್ಯಾಲೆನ್ಸ್"],
      a: { en: "Jan Dhan (PMJDY) is a government scheme for a basic savings account with zero minimum balance. You get a RuPay debit card with it, and it also comes with accident insurance cover. Any adult without an account can open one at any bank branch with Aadhaar.",
           kn: "ಜನ್‌ಧನ್ (PMJDY) ಸರ್ಕಾರದ ಯೋಜನೆ. ಕನಿಷ್ಠ ಬ್ಯಾಲೆನ್ಸ್ ಇಲ್ಲದ ಮೂಲ ಉಳಿತಾಯ ಖಾತೆ. ರುಪೇ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಸಿಗುತ್ತದೆ, ಅಪಘಾತ ವಿಮೆಯೂ ಇರುತ್ತದೆ. ಖಾತೆ ಇಲ್ಲದ ಯಾವುದೇ ವಯಸ್ಕರು ಆಧಾರ್ ಜೊತೆ ಯಾವುದೇ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ತೆರೆಯಬಹುದು." }
    },
    {
      id: "kyc", chip: false,
      k: ["kyc", "know your customer", "update kyc", "ಕೆವೈಸಿ", "ಕೆ ವೈ ಸಿ"],
      a: { en: "KYC means 'Know Your Customer'. The bank checks your identity with Aadhaar and address proof. Do KYC only inside the bank branch or the official bank app. If someone calls or sends a link saying 'your KYC is expiring, share OTP', it is a FRAUD. Never share OTP.",
           kn: "KYC ಎಂದರೆ 'ನಿಮ್ಮ ಗ್ರಾಹಕರನ್ನು ತಿಳಿಯಿರಿ'. ಬ್ಯಾಂಕ್ ಆಧಾರ್ ಮತ್ತು ವಿಳಾಸ ದಾಖಲೆಯಿಂದ ನಿಮ್ಮ ಗುರುತು ಪರಿಶೀಲಿಸುತ್ತದೆ. KYC ಅನ್ನು ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಅಥವಾ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ಮಾತ್ರ ಮಾಡಿ. 'ನಿಮ್ಮ KYC ಮುಗಿಯುತ್ತದೆ, OTP ಹೇಳಿ' ಎಂದು ಕರೆ ಅಥವಾ ಲಿಂಕ್ ಬಂದರೆ ಅದು ಮೋಸ. ಎಂದಿಗೂ OTP ಹೇಳಬೇಡಿ." }
    },
    {
      id: "deposit", chip: false,
      k: ["deposit", "put money", "pay in", "cheque", "check deposit", "ಜಮಾ", "ಠೇವಣಿ ಹೇಗೆ", "ಚೆಕ್"],
      a: { en: "To deposit cash: fill a pay-in slip at the branch with your account number and amount, and give it with the cash at the counter. Keep the stamped receipt. You can also deposit at a cash deposit machine or transfer by UPI from your phone.",
           kn: "ನಗದು ಜಮಾ ಮಾಡಲು: ಶಾಖೆಯಲ್ಲಿ ಪೇ-ಇನ್ ಸ್ಲಿಪ್‌ನಲ್ಲಿ ಖಾತೆ ಸಂಖ್ಯೆ ಮತ್ತು ಮೊತ್ತ ಬರೆದು ಹಣದ ಜೊತೆ ಕೌಂಟರ್‌ನಲ್ಲಿ ಕೊಡಿ. ಮುದ್ರೆ ಇರುವ ರಸೀದಿ ಇಟ್ಟುಕೊಳ್ಳಿ. ನಗದು ಜಮಾ ಯಂತ್ರ ಅಥವಾ ಫೋನಿನಿಂದ UPI ಮೂಲಕವೂ ಹಣ ಹಾಕಬಹುದು." }
    },
    {
      id: "withdraw", chip: false,
      k: ["withdraw", "take money", "get cash", "withdrawal", "ಹಿಂಪಡೆ", "ಹಣ ತೆಗೆ", "ವಿತ್‌ಡ್ರಾ", "ವಿತ್ ಡ್ರಾ"],
      a: { en: "To withdraw money: use an ATM with your debit card and PIN, or fill a withdrawal slip at the branch counter. Count the cash before you leave, and never tell your PIN to anyone, even bank staff.",
           kn: "ಹಣ ತೆಗೆಯಲು: ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಮತ್ತು ಪಿನ್‌ನಿಂದ ATM ಬಳಸಿ, ಅಥವಾ ಶಾಖೆಯಲ್ಲಿ ವಿತ್‌ಡ್ರಾ ಸ್ಲಿಪ್ ತುಂಬಿ ಕೌಂಟರ್‌ನಲ್ಲಿ ಕೊಡಿ. ಹೊರಡುವ ಮುನ್ನ ಹಣ ಎಣಿಸಿ. ನಿಮ್ಮ ಪಿನ್ ಅನ್ನು ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿ ಸೇರಿ ಯಾರಿಗೂ ಹೇಳಬೇಡಿ." }
    },
    {
      id: "atm", chip: { en: "How to use an ATM safely?", kn: "ATM ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಹೇಗೆ ಬಳಸುವುದು?" },
      k: ["atm", "debit card", "card", "pin", "ಎಟಿಎಂ", "ATM", "ಡೆಬಿಟ್", "ಕಾರ್ಡ್", "ಪಿನ್"],
      a: { en: "ATM safety: 1) Cover the keypad when you type your PIN. 2) Do not take help from strangers, even if they seem kind. 3) Never share your PIN or the 3-digit CVV on the back of the card. 4) Take your card and receipt back. 5) If the card gets stuck, call your bank right away.",
           kn: "ATM ಸುರಕ್ಷತೆ: 1) ಪಿನ್ ಒತ್ತುವಾಗ ಕೀಪ್ಯಾಡ್ ಮುಚ್ಚಿಕೊಳ್ಳಿ. 2) ಅಪರಿಚಿತರ ಸಹಾಯ ಪಡೆಯಬೇಡಿ, ಅವರು ಒಳ್ಳೆಯವರಂತೆ ಕಂಡರೂ. 3) ಪಿನ್ ಅಥವಾ ಕಾರ್ಡ್ ಹಿಂದಿನ 3 ಅಂಕಿಯ CVV ಯಾರಿಗೂ ಹೇಳಬೇಡಿ. 4) ಕಾರ್ಡ್ ಮತ್ತು ರಸೀದಿ ವಾಪಸ್ ತೆಗೆದುಕೊಳ್ಳಿ. 5) ಕಾರ್ಡ್ ಸಿಕ್ಕಿಹಾಕಿಕೊಂಡರೆ ತಕ್ಷಣ ಬ್ಯಾಂಕ್‌ಗೆ ಕರೆ ಮಾಡಿ." }
    },
    {
      id: "lostcard", chip: false,
      k: ["card is lost", "card stolen", "card was stolen", "lost", "stolen", "lost card", "stolen card", "block card", "card lost", "lost my card", "phone lost", "lost phone", "ಕಳೆದು", "ಕಾರ್ಡ್ ಕಳೆ", "ಕಾರ್ಡ್ ಕಳ್ಳ", "ಬ್ಲಾಕ್", "ಫೋನ್ ಕಳೆ"],
      a: { en: "If your card or phone is lost: call your bank's customer care number at once (it is printed on your passbook) and ask them to BLOCK the card or UPI. Then change your PIN, and inform the nearest police station. Doing it fast protects your money.",
           kn: "ಕಾರ್ಡ್ ಅಥವಾ ಫೋನ್ ಕಳೆದರೆ: ತಕ್ಷಣ ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನ ಗ್ರಾಹಕ ಸೇವಾ ನಂಬರ್‌ಗೆ ಕರೆ ಮಾಡಿ (ಪಾಸ್‌ಬುಕ್‌ನಲ್ಲಿ ಇರುತ್ತದೆ), ಕಾರ್ಡ್ ಅಥವಾ UPI ಅನ್ನು ಬ್ಲಾಕ್ ಮಾಡಲು ಹೇಳಿ. ನಂತರ ಪಿನ್ ಬದಲಿಸಿ ಮತ್ತು ಹತ್ತಿರದ ಪೊಲೀಸ್ ಠಾಣೆಗೆ ತಿಳಿಸಿ. ವೇಗವಾಗಿ ಮಾಡಿದರೆ ನಿಮ್ಮ ಹಣ ಸುರಕ್ಷಿತ." }
    },
    {
      id: "upi", chip: { en: "What is UPI and how do I use it?", kn: "UPI ಎಂದರೇನು, ಹೇಗೆ ಬಳಸುವುದು?" },
      k: ["upi", "phonepe", "phone pe", "google pay", "gpay", "paytm", "bhim", "qr", "scan", "ಯುಪಿಐ", "ಫೋನ್ ಪೇ", "ಗೂಗಲ್ ಪೇ", "ಕ್ಯೂಆರ್", "ಸ್ಕ್ಯಾನ್"],
      a: { en: "UPI lets you send and receive money from your phone in seconds, 24 hours a day. Apps: PhonePe, Google Pay, Paytm, BHIM. Steps: open the app, scan the shop's QR code or enter the mobile number, type the amount, then enter your UPI PIN to PAY. Remember: you need the PIN only to SEND money. You never need a PIN to RECEIVE money.",
           kn: "UPI ಮೂಲಕ ಫೋನ್‌ನಿಂದ ಕ್ಷಣದಲ್ಲಿ, ದಿನದ 24 ಗಂಟೆ ಹಣ ಕಳುಹಿಸಬಹುದು, ಪಡೆಯಬಹುದು. ಆ್ಯಪ್‌ಗಳು: ಫೋನ್‌ಪೇ, ಗೂಗಲ್ ಪೇ, ಪೇಟಿಎಂ, BHIM. ಹಂತಗಳು: ಆ್ಯಪ್ ತೆರೆಯಿರಿ, ಅಂಗಡಿಯ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಅಥವಾ ಮೊಬೈಲ್ ನಂಬರ್ ಹಾಕಿ, ಮೊತ್ತ ಬರೆಯಿರಿ, ನಂತರ ಹಣ ಕಳುಹಿಸಲು UPI ಪಿನ್ ಹಾಕಿ. ನೆನಪಿಡಿ: ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ ಪಿನ್ ಬೇಕು. ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ ಪಿನ್ ಬೇಕಿಲ್ಲ." }
    },
    {
      id: "upiwrong", chip: false,
      k: ["wrong number", "sent by mistake", "wrong person", "wrong upi", "money stuck", "payment failed", "transaction failed", "refund", "ತಪ್ಪು ನಂಬರ್", "ತಪ್ಪಾಗಿ ಕಳುಹಿ", "ಪೇಮೆಂಟ್ ವಿಫಲ", "ಹಣ ಕಟ್ ಆಗಿ"],
      a: { en: "If you sent money to a wrong number: 1) Call your bank's customer care and tell them the date, amount and transaction ID. 2) Raise a complaint in your UPI app (Help or Raise issue). 3) Do not trust anyone who calls claiming to return your money and asks for a PIN. If a payment failed but money was cut, it is usually returned automatically within a few working days; if not, complain to your bank.",
           kn: "ತಪ್ಪು ನಂಬರ್‌ಗೆ ಹಣ ಕಳುಹಿಸಿದರೆ: 1) ಬ್ಯಾಂಕ್ ಗ್ರಾಹಕ ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ, ದಿನಾಂಕ, ಮೊತ್ತ ಮತ್ತು ವಹಿವಾಟು ಐಡಿ ಹೇಳಿ. 2) ನಿಮ್ಮ UPI ಆ್ಯಪ್‌ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ (Help ಅಥವಾ Raise issue). 3) ಹಣ ವಾಪಸ್ ಕೊಡುತ್ತೇನೆ ಎಂದು ಕರೆ ಮಾಡಿ ಪಿನ್ ಕೇಳುವವರನ್ನು ನಂಬಬೇಡಿ. ಪೇಮೆಂಟ್ ವಿಫಲವಾಗಿ ಹಣ ಕಟ್ ಆದರೆ ಸಾಮಾನ್ಯವಾಗಿ ಕೆಲವು ಕೆಲಸದ ದಿನಗಳಲ್ಲಿ ತಾನಾಗಿ ವಾಪಸ್ ಬರುತ್ತದೆ; ಬರದಿದ್ದರೆ ಬ್ಯಾಂಕ್‌ಗೆ ದೂರು ನೀಡಿ." }
    },
    {
      id: "otp", chip: { en: "Should I share my OTP?", kn: "OTP ಯಾರಿಗಾದರೂ ಹೇಳಬಹುದೇ?" },
      k: ["otp", "one time password", "verification code", "ಓಟಿಪಿ", "ಒಟಿಪಿ", "OTP"],
      a: { en: "NEVER share your OTP with anyone. Not with a bank officer, not with a caller, not with a friend. A real bank never asks for your OTP, PIN, CVV or password on a call or message. If someone asks, cut the call. The OTP is the key to your money.",
           kn: "OTP ಅನ್ನು ಯಾರಿಗೂ ಎಂದಿಗೂ ಹೇಳಬೇಡಿ. ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿ, ಕರೆ ಮಾಡಿದವರು, ಸ್ನೇಹಿತರು, ಯಾರಿಗೂ ಬೇಡ. ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಕರೆ ಅಥವಾ ಸಂದೇಶದಲ್ಲಿ OTP, ಪಿನ್, CVV, ಪಾಸ್‌ವರ್ಡ್ ಕೇಳುವುದೇ ಇಲ್ಲ. ಯಾರಾದರೂ ಕೇಳಿದರೆ ಕರೆ ಕಟ್ ಮಾಡಿ. OTP ನಿಮ್ಮ ಹಣದ ಕೀಲಿ." }
    },
    {
      id: "fakecall", chip: { en: "Someone called saying they are from my bank", kn: "ಬ್ಯಾಂಕ್‌ನಿಂದ ಎಂದು ಯಾರೋ ಕರೆ ಮಾಡಿದರು" },
      k: ["fake call", "bank called", "called me", "phone call", "caller", "from my bank", "officer called", "account blocked", "account will be", "prize", "lottery", "won", "ಕರೆ ಮಾಡಿ", "ಫೋನ್ ಕರೆ", "ಬ್ಯಾಂಕ್‌ನಿಂದ", "ಲಾಟರಿ", "ಬಹುಮಾನ", "ಖಾತೆ ಬ್ಲಾಕ್"],
      a: { en: "Be careful, this is the most common fraud. Cheats pretend to be bank staff and say 'your account will be blocked' or 'you won a prize'. What to do: 1) Do not share OTP, PIN, CVV or Aadhaar details. 2) Cut the call. 3) Call your bank on the number printed on your passbook or card. 4) If you already shared something, call 1930 immediately.",
           kn: "ಎಚ್ಚರ, ಇದು ಅತಿ ಸಾಮಾನ್ಯ ಮೋಸ. ಮೋಸಗಾರರು ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿಯಂತೆ ನಟಿಸಿ 'ನಿಮ್ಮ ಖಾತೆ ಬ್ಲಾಕ್ ಆಗುತ್ತದೆ' ಅಥವಾ 'ನಿಮಗೆ ಬಹುಮಾನ ಬಂದಿದೆ' ಎನ್ನುತ್ತಾರೆ. ಏನು ಮಾಡಬೇಕು: 1) OTP, ಪಿನ್, CVV, ಆಧಾರ್ ವಿವರ ಹೇಳಬೇಡಿ. 2) ಕರೆ ಕಟ್ ಮಾಡಿ. 3) ಪಾಸ್‌ಬುಕ್ ಅಥವಾ ಕಾರ್ಡ್‌ನಲ್ಲಿರುವ ನಂಬರ್‌ಗೆ ನೀವೇ ಬ್ಯಾಂಕ್‌ಗೆ ಕರೆ ಮಾಡಿ. 4) ಈಗಾಗಲೇ ಏನಾದರೂ ಹೇಳಿದ್ದರೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ." }
    },
    {
      id: "fakelink", chip: { en: "What are fake links and messages?", kn: "ನಕಲಿ ಲಿಂಕ್ ಮತ್ತು ಸಂದೇಶ ಎಂದರೇನು?" },
      k: ["link", "sms", "message", "whatsapp", "website", "apk", "phishing", "click", "download", "ಲಿಂಕ್", "ಸಂದೇಶ", "ವಾಟ್ಸಾಪ್", "ವೆಬ್‌ಸೈಟ್", "ಕ್ಲಿಕ್"],
      a: { en: "Cheats send SMS or WhatsApp messages with links, like 'claim your reward' or 'update KYC now'. Do not click them and do not install any APK file sent to you. The link opens a copy of the bank page that steals your details. Open your bank's official app or go to the branch instead.",
           kn: "ಮೋಸಗಾರರು 'ಬಹುಮಾನ ಪಡೆಯಿರಿ', 'ಈಗಲೇ KYC ಅಪ್‌ಡೇಟ್ ಮಾಡಿ' ಎಂದು ಲಿಂಕ್ ಇರುವ SMS ಅಥವಾ ವಾಟ್ಸಾಪ್ ಸಂದೇಶ ಕಳುಹಿಸುತ್ತಾರೆ. ಅದನ್ನು ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ, ಬಂದ ಯಾವುದೇ APK ಫೈಲ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ. ಆ ಲಿಂಕ್ ಬ್ಯಾಂಕ್‌ನ ನಕಲಿ ಪುಟ ತೆರೆದು ನಿಮ್ಮ ವಿವರ ಕದಿಯುತ್ತದೆ. ಬದಲಿಗೆ ಬ್ಯಾಂಕ್‌ನ ಅಧಿಕೃತ ಆ್ಯಪ್ ಬಳಸಿ ಅಥವಾ ಶಾಖೆಗೆ ಹೋಗಿ." }
    },
    {
      id: "collect", chip: false,
      k: ["collect request", "receive money", "request money", "pin to receive", "scan to receive", "ಹಣ ಪಡೆಯ", "ರಿಕ್ವೆಸ್ಟ್"],
      a: { en: "Important: you NEVER need to enter a PIN or scan a QR code to RECEIVE money. If a stranger says 'I am sending you money, scan this QR or approve this request', it is a trick, and money will be taken from you. Only enter the PIN when YOU want to pay.",
           kn: "ಮುಖ್ಯ: ಹಣ ಪಡೆಯಲು ಪಿನ್ ಹಾಕುವ ಅಥವಾ QR ಸ್ಕ್ಯಾನ್ ಮಾಡುವ ಅಗತ್ಯ ಎಂದಿಗೂ ಇಲ್ಲ. ಅಪರಿಚಿತರು 'ನಾನು ಹಣ ಕಳುಹಿಸುತ್ತೇನೆ, ಈ QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಅಥವಾ ರಿಕ್ವೆಸ್ಟ್ ಒಪ್ಪಿ' ಎಂದರೆ ಅದು ಮೋಸ; ನಿಮ್ಮ ಹಣವೇ ಹೋಗುತ್ತದೆ. ನೀವು ಹಣ ಕಳುಹಿಸುವಾಗ ಮಾತ್ರ ಪಿನ್ ಹಾಕಿ." }
    },
    {
      id: "cheated", chip: { en: "I was cheated. What should I do?", kn: "ನನಗೆ ಮೋಸವಾಗಿದೆ, ಏನು ಮಾಡಲಿ?" },
      k: ["cheated", "fraud happened", "scam happened", "lost money", "money gone", "money deducted", "hacked", "complaint", "report", "1930", "cyber", "i was fooled", "ಮೋಸ ಹೋ", "ಮೋಸವಾ", "ಹಣ ಹೋ", "ದೂರು", "ಸೈಬರ್", "ಹಣ ಕಳೆದುಕೊಂ"],
      a: { en: "Act FAST, the first hour matters most. 1) Call the cyber crime helpline 1930 now. 2) Call your bank and ask them to block your card or account. 3) Report online at cybercrime.gov.in. 4) Visit the police station if the amount is big. 5) Keep screenshots, messages and the transaction ID. Do not feel ashamed; many educated people get cheated too.",
           kn: "ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ, ಮೊದಲ ಒಂದು ಗಂಟೆ ಬಹಳ ಮುಖ್ಯ. 1) ಸೈಬರ್ ಕ್ರೈಂ ಸಹಾಯವಾಣಿ 1930 ಗೆ ಈಗಲೇ ಕರೆ ಮಾಡಿ. 2) ಬ್ಯಾಂಕ್‌ಗೆ ಕರೆ ಮಾಡಿ ಕಾರ್ಡ್ ಅಥವಾ ಖಾತೆ ಬ್ಲಾಕ್ ಮಾಡಲು ಹೇಳಿ. 3) cybercrime.gov.in ನಲ್ಲಿ ಆನ್‌ಲೈನ್ ದೂರು ನೀಡಿ. 4) ಮೊತ್ತ ದೊಡ್ಡದಿದ್ದರೆ ಪೊಲೀಸ್ ಠಾಣೆಗೆ ಹೋಗಿ. 5) ಸ್ಕ್ರೀನ್‌ಶಾಟ್, ಸಂದೇಶ ಮತ್ತು ವಹಿವಾಟು ಐಡಿ ಉಳಿಸಿಕೊಳ್ಳಿ. ನಾಚಿಕೆ ಪಡಬೇಡಿ; ಓದಿದ ಅನೇಕರಿಗೂ ಮೋಸವಾಗುತ್ತದೆ." }
    },
    {
      id: "saving", chip: { en: "Why should I save money?", kn: "ಹಣ ಏಕೆ ಉಳಿಸಬೇಕು?" },
      k: ["why save", "save money", "saving", "savings", "how to save", "habit", "ಉಳಿತಾಯ", "ಉಳಿಸ"],
      a: { en: "Saving keeps you ready for sickness, a poor harvest, marriage, school fees or any emergency, without taking a loan. Tips: 1) Save first, spend what is left. 2) Even Rs 50 a week adds up. 3) Keep savings in a bank, not at home. 4) Aim for 3 to 6 months of expenses as an emergency fund. Try the Savings page on this website.",
           kn: "ಉಳಿತಾಯದಿಂದ ಅನಾರೋಗ್ಯ, ಬೆಳೆ ನಷ್ಟ, ಮದುವೆ, ಶಾಲೆ ಶುಲ್ಕ ಅಥವಾ ಯಾವುದೇ ತುರ್ತು ಸಮಯದಲ್ಲಿ ಸಾಲ ಮಾಡದೆ ನಿಭಾಯಿಸಬಹುದು. ಸಲಹೆಗಳು: 1) ಮೊದಲು ಉಳಿಸಿ, ಉಳಿದದ್ದನ್ನು ಖರ್ಚು ಮಾಡಿ. 2) ವಾರಕ್ಕೆ ₹50 ಉಳಿಸಿದರೂ ಬೆಳೆಯುತ್ತದೆ. 3) ಹಣವನ್ನು ಮನೆಯಲ್ಲಿ ಅಲ್ಲ, ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಇಡಿ. 4) 3 ರಿಂದ 6 ತಿಂಗಳ ಖರ್ಚಿನಷ್ಟು ತುರ್ತು ನಿಧಿ ಇರಲಿ. ಈ ವೆಬ್‌ಸೈಟ್‌ನ ಉಳಿತಾಯ ಪುಟ ನೋಡಿ." }
    },
    {
      id: "emergency", chip: false,
      k: ["emergency fund", "emergency", "rainy day", "ತುರ್ತು ನಿಧಿ", "ತುರ್ತು"],
      a: { en: "An emergency fund is money kept aside only for sudden needs like illness or job loss. Try to build 3 to 6 months of your household expenses. Start small, for example Rs 100 a week, and keep it in a savings account where you can take it out easily.",
           kn: "ತುರ್ತು ನಿಧಿ ಎಂದರೆ ಅನಾರೋಗ್ಯ ಅಥವಾ ಕೆಲಸ ಕಳೆದುಕೊಳ್ಳುವಂತಹ ಹಠಾತ್ ಅಗತ್ಯಕ್ಕೆ ಮಾತ್ರ ಬದಿಗಿಟ್ಟ ಹಣ. ಮನೆಯ 3 ರಿಂದ 6 ತಿಂಗಳ ಖರ್ಚಿನಷ್ಟು ಕೂಡಿಸಲು ಪ್ರಯತ್ನಿಸಿ. ವಾರಕ್ಕೆ ₹100 ರಂತೆ ಸಣ್ಣದಾಗಿ ಶುರು ಮಾಡಿ; ಸುಲಭವಾಗಿ ತೆಗೆಯಬಹುದಾದ ಉಳಿತಾಯ ಖಾತೆಯಲ್ಲಿ ಇಡಿ." }
    },
    {
      id: "budget", chip: { en: "How do I make a budget?", kn: "ಬಜೆಟ್ ಹೇಗೆ ಮಾಡುವುದು?" },
      k: ["budget", "plan expenses", "monthly expense", "household expense", "track spending", "ಬಜೆಟ್", "ಖರ್ಚು ಯೋಜನೆ", "ತಿಂಗಳ ಖರ್ಚು"],
      a: { en: "A budget is a plan for your money. Steps: 1) Write your total monthly income. 2) List all expenses: food, rent, electricity, school, farming, travel. 3) Mark which are NEEDS and which are WANTS. 4) Keep some amount for savings. 5) Check at the end of the month and adjust. Use the calculator on the Savings page.",
           kn: "ಬಜೆಟ್ ಎಂದರೆ ನಿಮ್ಮ ಹಣದ ಯೋಜನೆ. ಹಂತಗಳು: 1) ತಿಂಗಳ ಒಟ್ಟು ಆದಾಯ ಬರೆಯಿರಿ. 2) ಎಲ್ಲಾ ಖರ್ಚುಗಳ ಪಟ್ಟಿ ಮಾಡಿ: ಆಹಾರ, ಬಾಡಿಗೆ, ವಿದ್ಯುತ್, ಶಾಲೆ, ಕೃಷಿ, ಪ್ರಯಾಣ. 3) ಯಾವುದು ಅಗತ್ಯ ಮತ್ತು ಯಾವುದು ಬಯಕೆ ಎಂದು ಗುರುತಿಸಿ. 4) ಉಳಿತಾಯಕ್ಕೆ ಒಂದು ಮೊತ್ತ ಇಡಿ. 5) ತಿಂಗಳ ಕೊನೆಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ ಸರಿಪಡಿಸಿ. ಉಳಿತಾಯ ಪುಟದ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಬಳಸಿ." }
    },
    {
      id: "rule", chip: { en: "What is the 50/30/20 rule?", kn: "50/30/20 ನಿಯಮ ಎಂದರೇನು?" },
      k: ["50/30/20", "50 30 20", "rule", "needs and wants", "needs wants", "ನಿಯಮ", "ಅಗತ್ಯ ಮತ್ತು ಬಯಕೆ", "ಅಗತ್ಯ"],
      a: { en: "The 50/30/20 rule splits your income into 3 parts: 50% for NEEDS (food, rent, bills), 30% for WANTS (festivals, outings, new clothes), and 20% for SAVINGS. Example: if you earn Rs 10,000, then Rs 5,000 for needs, Rs 3,000 for wants, Rs 2,000 for savings. If you cannot do 20%, begin with 5% and increase slowly.",
           kn: "50/30/20 ನಿಯಮ ನಿಮ್ಮ ಆದಾಯವನ್ನು 3 ಭಾಗ ಮಾಡುತ್ತದೆ: 50% ಅಗತ್ಯಗಳಿಗೆ (ಆಹಾರ, ಬಾಡಿಗೆ, ಬಿಲ್), 30% ಬಯಕೆಗಳಿಗೆ (ಹಬ್ಬ, ಸುತ್ತಾಟ, ಹೊಸ ಬಟ್ಟೆ), 20% ಉಳಿತಾಯಕ್ಕೆ. ಉದಾಹರಣೆ: ₹10,000 ಆದಾಯವಿದ್ದರೆ ₹5,000 ಅಗತ್ಯಕ್ಕೆ, ₹3,000 ಬಯಕೆಗೆ, ₹2,000 ಉಳಿತಾಯಕ್ಕೆ. 20% ಸಾಧ್ಯವಿಲ್ಲದಿದ್ದರೆ 5% ನಿಂದ ಶುರು ಮಾಡಿ ನಿಧಾನವಾಗಿ ಹೆಚ್ಚಿಸಿ." }
    },
    {
      id: "interest", chip: false,
      k: ["interest", "compound", "returns", "profit on", "ಬಡ್ಡಿ"],
      a: { en: "Interest is extra money the bank pays you for keeping money with it (or that you pay when you take a loan). On savings, the earlier you start and the longer you keep money, the more it grows, because you earn interest on your interest too. Ask your bank for the current rate.",
           kn: "ಬಡ್ಡಿ ಎಂದರೆ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಹಣ ಇಟ್ಟಿದ್ದಕ್ಕೆ ಬ್ಯಾಂಕ್ ನಿಮಗೆ ಕೊಡುವ ಹೆಚ್ಚುವರಿ ಹಣ (ಸಾಲ ತೆಗೆದರೆ ನೀವು ಕೊಡುವ ಹಣವೂ ಹೌದು). ಬೇಗ ಶುರು ಮಾಡಿ ಹೆಚ್ಚು ಕಾಲ ಇಟ್ಟರೆ ಹೆಚ್ಚು ಬೆಳೆಯುತ್ತದೆ, ಏಕೆಂದರೆ ಬಡ್ಡಿಯ ಮೇಲೆಯೂ ಬಡ್ಡಿ ಸಿಗುತ್ತದೆ. ಈಗಿನ ದರವನ್ನು ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಕೇಳಿ." }
    },
    {
      id: "fd", chip: false,
      k: ["fixed deposit", " fd ", "recurring", " rd ", "post office", "ಸ್ಥಿರ ಠೇವಣಿ", "ಆವರ್ತಕ", "ಎಫ್‌ಡಿ", "ಆರ್‌ಡಿ", "ಅಂಚೆ"],
      a: { en: "Fixed Deposit (FD): put a lump sum for a fixed time (say 1 year) and get a fixed interest; breaking early may cost a small penalty. Recurring Deposit (RD): save a small fixed amount every month, ideal if you have a monthly income. Post office also offers safe schemes. Ask your bank or post office for current rates.",
           kn: "ಸ್ಥಿರ ಠೇವಣಿ (FD): ಒಮ್ಮೆಗೆ ಮೊತ್ತವನ್ನು ನಿಗದಿತ ಸಮಯಕ್ಕೆ (ಉದಾ. 1 ವರ್ಷ) ಇಟ್ಟು ನಿಶ್ಚಿತ ಬಡ್ಡಿ ಪಡೆಯಿರಿ; ಮುಂಚೆ ತೆಗೆದರೆ ಸ್ವಲ್ಪ ದಂಡ ಇರಬಹುದು. ಆವರ್ತಕ ಠೇವಣಿ (RD): ಪ್ರತಿ ತಿಂಗಳು ಸಣ್ಣ ನಿಗದಿತ ಮೊತ್ತ ಕಟ್ಟಿ, ತಿಂಗಳ ಆದಾಯ ಇರುವವರಿಗೆ ಉತ್ತಮ. ಅಂಚೆ ಕಚೇರಿಯಲ್ಲೂ ಸುರಕ್ಷಿತ ಯೋಜನೆಗಳಿವೆ. ಈಗಿನ ದರವನ್ನು ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿಯಲ್ಲಿ ಕೇಳಿ." }
    },
    {
      id: "loan", chip: { en: "How to take a loan wisely?", kn: "ಸಾಲವನ್ನು ಜಾಣತನದಿಂದ ಹೇಗೆ ತೆಗೆದುಕೊಳ್ಳುವುದು?" },
      k: ["loan", "borrow", "emi", "moneylender", "money lender", "kisan credit", "kcc", "mortgage", "ಸಾಲ", "ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್", "ಇಎಂಐ", "ಲೇವಾದೇವಿ", "ಬಡ್ಡಿ ವ್ಯಾಪಾರಿ"],
      a: { en: "Loan tips: 1) Prefer a bank or cooperative society loan over a moneylender, as interest is much lower. 2) Borrow only what you can repay. 3) Ask for the interest rate, EMI amount and all charges in writing. 4) Never pay money in advance to get a loan; that is a fraud. Farmers can ask their bank about the Kisan Credit Card (KCC).",
           kn: "ಸಾಲದ ಸಲಹೆ: 1) ಲೇವಾದೇವಿಗಾರರ ಬದಲು ಬ್ಯಾಂಕ್ ಅಥವಾ ಸಹಕಾರ ಸಂಘದ ಸಾಲ ಆರಿಸಿ, ಬಡ್ಡಿ ಬಹಳ ಕಡಿಮೆ. 2) ತೀರಿಸಲು ಸಾಧ್ಯವಿರುವಷ್ಟೇ ಸಾಲ ತೆಗೆದುಕೊಳ್ಳಿ. 3) ಬಡ್ಡಿ ದರ, EMI ಮತ್ತು ಎಲ್ಲಾ ಶುಲ್ಕಗಳನ್ನು ಲಿಖಿತವಾಗಿ ಕೇಳಿ. 4) ಸಾಲ ಕೊಡಿಸುತ್ತೇವೆ ಎಂದು ಮುಂಗಡ ಹಣ ಕೇಳಿದರೆ ಕೊಡಬೇಡಿ, ಅದು ಮೋಸ. ರೈತರು ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (KCC) ಬಗ್ಗೆ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಕೇಳಬಹುದು." }
    },
    {
      id: "insurance", chip: { en: "Is there cheap insurance for us?", kn: "ನಮಗೆ ಕಡಿಮೆ ಬೆಲೆಯ ವಿಮೆ ಇದೆಯೇ?" },
      k: ["insurance", "pmjjby", "pmsby", "suraksha bima", "jeevan jyoti", "accident cover", "life cover", "ವಿಮೆ", "ಇನ್ಶೂರೆನ್ಸ್", "ಇನ್ಸೂರೆನ್ಸ್"],
      a: { en: "Yes. Government schemes through your bank account: PM Suraksha Bima Yojana (accident cover of Rs 2 lakh for about Rs 20 a year) and PM Jeevan Jyoti Bima Yojana (life cover of Rs 2 lakh for about Rs 436 a year). Ask at your bank branch to check eligibility and the current premium.",
           kn: "ಹೌದು. ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯ ಮೂಲಕ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಿವೆ: ಪ್ರಧಾನ ಮಂತ್ರಿ ಸುರಕ್ಷಾ ಬಿಮಾ ಯೋಜನೆ (ವರ್ಷಕ್ಕೆ ಸುಮಾರು ₹20 ಕ್ಕೆ ₹2 ಲಕ್ಷ ಅಪಘಾತ ವಿಮೆ) ಮತ್ತು ಪ್ರಧಾನ ಮಂತ್ರಿ ಜೀವನ್ ಜ್ಯೋತಿ ಬಿಮಾ ಯೋಜನೆ (ವರ್ಷಕ್ಕೆ ಸುಮಾರು ₹436 ಕ್ಕೆ ₹2 ಲಕ್ಷ ಜೀವ ವಿಮೆ). ಅರ್ಹತೆ ಮತ್ತು ಈಗಿನ ಪ್ರೀಮಿಯಂ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಕೇಳಿ." }
    },
    {
      id: "pension", chip: false,
      k: ["pension", "old age", "retirement", "atal pension", "apy", "ಪಿಂಚಣಿ", "ನಿವೃತ್ತಿ", "ಅಟಲ್"],
      a: { en: "For old age, you can join the Atal Pension Yojana (APY) through your bank. You save a small amount every month while young and get a monthly pension after age 60. The earlier you join, the smaller your monthly payment. Ask your bank branch for details.",
           kn: "ವೃದ್ಧಾಪ್ಯಕ್ಕಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಮೂಲಕ ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆ (APY) ಗೆ ಸೇರಬಹುದು. ಯೌವನದಲ್ಲಿ ತಿಂಗಳಿಗೆ ಸ್ವಲ್ಪ ಹಣ ಕಟ್ಟಿದರೆ 60 ವರ್ಷದ ನಂತರ ತಿಂಗಳ ಪಿಂಚಣಿ ಸಿಗುತ್ತದೆ. ಬೇಗ ಸೇರಿದರೆ ತಿಂಗಳ ಕಂತು ಕಡಿಮೆ. ವಿವರಗಳಿಗೆ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಕೇಳಿ." }
    },
    {
      id: "pmkisan", chip: false,
      k: ["pm kisan", "pm-kisan", "kisan", "farmer", "subsidy", "dbt", "government scheme", "scheme", "ಕಿಸಾನ್", "ರೈತ", "ಸಬ್ಸಿಡಿ", "ಯೋಜನೆ"],
      a: { en: "Government benefits like PM-KISAN for farmers and many subsidies are sent straight into your bank account (DBT). So keep your account active, linked to Aadhaar and mobile number. Check scheme details at your village office or on the official government websites, and never pay anyone to 'get' a scheme.",
           kn: "ರೈತರಿಗೆ PM-KISAN ಮತ್ತು ಅನೇಕ ಸಬ್ಸಿಡಿಗಳು ನೇರವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ (DBT) ಬರುತ್ತವೆ. ಆದ್ದರಿಂದ ಖಾತೆಯನ್ನು ಸಕ್ರಿಯವಾಗಿಡಿ, ಆಧಾರ್ ಮತ್ತು ಮೊಬೈಲ್ ನಂಬರ್‌ಗೆ ಜೋಡಿಸಿ. ಯೋಜನೆಗಳ ವಿವರವನ್ನು ಗ್ರಾಮ ಕಚೇರಿಯಲ್ಲಿ ಅಥವಾ ಸರ್ಕಾರದ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನೋಡಿ; ಯೋಜನೆ 'ಕೊಡಿಸುತ್ತೇವೆ' ಎಂದು ಯಾರಿಗೂ ಹಣ ಕೊಡಬೇಡಿ." }
    },
    {
      id: "safe", chip: false,
      k: ["is my money safe", "money safe", "bank fail", "bank close", "bank bankrupt", "dicgc", "deposit insurance", "ಹಣ ಸುರಕ್ಷಿತ", "ಬ್ಯಾಂಕ್ ಮುಚ್ಚ"],
      a: { en: "Money in banks regulated by the RBI is protected. Your deposits in a bank are insured up to Rs 5 lakh per depositor per bank by DICGC. Keeping money in a bank is much safer than keeping cash at home.",
           kn: "RBI ನಿಯಂತ್ರಿತ ಬ್ಯಾಂಕ್‌ಗಳಲ್ಲಿ ನಿಮ್ಮ ಹಣಕ್ಕೆ ರಕ್ಷಣೆ ಇದೆ. DICGC ಮೂಲಕ ಪ್ರತಿ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಪ್ರತಿ ಠೇವಣಿದಾರರ ಠೇವಣಿಗೆ ₹5 ಲಕ್ಷದವರೆಗೆ ವಿಮೆ ಇರುತ್ತದೆ. ಮನೆಯಲ್ಲಿ ನಗದು ಇಡುವುದಕ್ಕಿಂತ ಬ್ಯಾಂಕ್ ಬಹಳ ಸುರಕ್ಷಿತ." }
    },
    {
      id: "passbook", chip: false,
      k: ["passbook", "balance", "check balance", "statement", "mini statement", "missed call", "ಪಾಸ್‌ಬುಕ್", "ಪಾಸ್ ಬುಕ್", "ಬ್ಯಾಲೆನ್ಸ್", "ಸ್ಟೇಟ್‌ಮೆಂಟ್"],
      a: { en: "You can check your balance by: 1) updating your passbook at the branch, 2) ATM balance enquiry or mini statement, 3) your bank's official app, or 4) the missed-call or SMS service from your registered mobile number (ask your bank for the number). Check your account every few days.",
           kn: "ಬ್ಯಾಲೆನ್ಸ್ ನೋಡುವ ವಿಧಾನಗಳು: 1) ಶಾಖೆಯಲ್ಲಿ ಪಾಸ್‌ಬುಕ್ ಎಂಟ್ರಿ ಮಾಡಿಸಿ, 2) ATM ನಲ್ಲಿ ಬ್ಯಾಲೆನ್ಸ್ ಅಥವಾ ಮಿನಿ ಸ್ಟೇಟ್‌ಮೆಂಟ್, 3) ಬ್ಯಾಂಕ್‌ನ ಅಧಿಕೃತ ಆ್ಯಪ್, 4) ನೋಂದಾಯಿತ ಮೊಬೈಲ್‌ನಿಂದ ಮಿಸ್ಡ್ ಕಾಲ್ ಅಥವಾ SMS ಸೇವೆ (ನಂಬರ್ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಕೇಳಿ). ಕೆಲವು ದಿನಕ್ಕೊಮ್ಮೆ ನಿಮ್ಮ ಖಾತೆ ಪರಿಶೀಲಿಸಿ." }
    },
    {
      id: "netbanking", chip: false,
      k: ["net banking", "netbanking", "internet banking", "mobile banking", "bank app", "online banking", "ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್", "ಮೊಬೈಲ್ ಬ್ಯಾಂಕಿಂಗ್", "ಬ್ಯಾಂಕ್ ಆ್ಯಪ್", "ಆನ್‌ಲೈನ್ ಬ್ಯಾಂಕಿಂಗ್"],
      a: { en: "Net banking and mobile banking let you check balance and send money from your phone. Use only your bank's official app from the Play Store, set a strong PIN or password, and never share it. Do not use net banking on someone else's phone or on a public computer.",
           kn: "ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಮೊಬೈಲ್ ಬ್ಯಾಂಕಿಂಗ್ ಮೂಲಕ ಫೋನ್‌ನಿಂದಲೇ ಬ್ಯಾಲೆನ್ಸ್ ನೋಡಬಹುದು, ಹಣ ಕಳುಹಿಸಬಹುದು. ಪ್ಲೇ ಸ್ಟೋರ್‌ನಿಂದ ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನ ಅಧಿಕೃತ ಆ್ಯಪ್ ಮಾತ್ರ ಬಳಸಿ, ಬಲವಾದ ಪಿನ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಇಟ್ಟು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ. ಬೇರೆಯವರ ಫೋನ್ ಅಥವಾ ಸಾರ್ವಜನಿಕ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಬಳಸಬೇಡಿ." }
    },
    {
      id: "password", chip: false,
      k: ["password", "strong pin", "change pin", "forgot pin", "forgot password", "ಪಾಸ್‌ವರ್ಡ್", "ಪಾಸ್ ವರ್ಡ್", "ಪಿನ್ ಮರೆ", "ಪಿನ್ ಬದಲ"],
      a: { en: "Choose a PIN that others cannot guess: not your birth year, phone number, or 1234. Do not write it on the card. If you forgot your PIN, reset it at an ATM, in the bank app, or at the branch. Change it every few months.",
           kn: "ಬೇರೆಯವರು ಊಹಿಸಲಾಗದ ಪಿನ್ ಇಡಿ: ಹುಟ್ಟಿದ ವರ್ಷ, ಫೋನ್ ನಂಬರ್ ಅಥವಾ 1234 ಬೇಡ. ಕಾರ್ಡ್ ಮೇಲೆ ಪಿನ್ ಬರೆಯಬೇಡಿ. ಪಿನ್ ಮರೆತರೆ ATM, ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ಅಥವಾ ಶಾಖೆಯಲ್ಲಿ ಹೊಸದಾಗಿ ಹೊಂದಿಸಿ. ಕೆಲವು ತಿಂಗಳಿಗೊಮ್ಮೆ ಬದಲಿಸಿ." }
    },
    {
      id: "feedback", chip: false,
      k: ["feedback", "rate", "vote", "was this helpful", "ಅಭಿಪ್ರಾಯ", "ರೇಟಿಂಗ್", "ಮತ"],
      a: { en: "You can give your feedback on the Feedback page, and vote 'Was this helpful?' at the bottom of the learning pages. Please do not write bank details or phone numbers there.",
           kn: "ಅಭಿಪ್ರಾಯ ಪುಟದಲ್ಲಿ ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ಬರೆಯಬಹುದು, ಕಲಿಕೆಯ ಪುಟಗಳ ಕೊನೆಯಲ್ಲಿ 'ಇದು ಉಪಯುಕ್ತವಾಗಿತ್ತೇ?' ಗೆ ಮತ ಹಾಕಬಹುದು. ದಯವಿಟ್ಟು ಅಲ್ಲಿ ಬ್ಯಾಂಕ್ ವಿವರ ಅಥವಾ ಫೋನ್ ನಂಬರ್ ಬರೆಯಬೇಡಿ." }
    },
    {
      id: "site", chip: { en: "What can I do on this website?", kn: "ಈ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಏನೇನು ಇದೆ?" },
      k: ["moneymate", "website", "this site", "what can i do", "pages", "help", "about", "ಮನಿಮೇಟ್", "ಈ ವೆಬ್", "ಸಹಾಯ", "ಏನೇನು"],
      a: { en: "MoneyMate has these pages: Banking (accounts, deposits, ATM, UPI), Savings (saving habits, 50/30/20 rule and a calculator), Tracker (write your income and spending and get saving tips), Fraud Safety (how cheats work, videos, what to do), Feedback, and About. Use the menu at the top to open any page. You can switch language with the button at the top.",
           kn: "ಮನಿಮೇಟ್‌ನಲ್ಲಿ ಈ ಪುಟಗಳಿವೆ: ಬ್ಯಾಂಕಿಂಗ್ (ಖಾತೆ, ಠೇವಣಿ, ATM, UPI), ಉಳಿತಾಯ (ಉಳಿತಾಯದ ಅಭ್ಯಾಸ, 50/30/20 ನಿಯಮ, ಕ್ಯಾಲ್ಕುಲೇಟರ್), ಖರ್ಚು ಟ್ರ್ಯಾಕರ್ (ಆದಾಯ, ಖರ್ಚು ಬರೆದು ಉಳಿತಾಯ ಸಲಹೆ ಪಡೆಯಿರಿ), ಮೋಸ ಸುರಕ್ಷತೆ (ಮೋಸಗಾರರ ವಿಧಾನ, ವಿಡಿಯೋ, ಏನು ಮಾಡಬೇಕು), ಅಭಿಪ್ರಾಯ ಮತ್ತು ನಮ್ಮ ಬಗ್ಗೆ. ಮೇಲಿನ ಮೆನುವಿನಿಂದ ಯಾವುದೇ ಪುಟ ತೆರೆಯಿರಿ. ಮೇಲಿನ ಬಟನ್‌ನಿಂದ ಭಾಷೆ ಬದಲಿಸಬಹುದು." }
    }
  ];

  // Quick-tap chips shown first (the ones with chip text), in this order
  var CHIP_ORDER = ["open", "upi", "otp", "fakecall", "cheated", "rule", "saving", "loan"];

  var T = {
    title:   { en: "MoneyMate Helper", kn: "ಮನಿಮೇಟ್ ಸಹಾಯಕ" },
    sub:     { en: "Ask about banks, savings and fraud", kn: "ಬ್ಯಾಂಕ್, ಉಳಿತಾಯ, ಮೋಸದ ಬಗ್ಗೆ ಕೇಳಿ" },
    ph:      { en: "Type your question…", kn: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ…" },
    send:    { en: "Send", kn: "ಕಳುಹಿಸಿ" },
    open:    { en: "Ask MoneyMate", kn: "ಕೇಳಿ" },
    openAria:{ en: "Open the MoneyMate chat helper", kn: "ಮನಿಮೇಟ್ ಸಹಾಯಕ ತೆರೆಯಿರಿ" },
    close:   { en: "Close chat", kn: "ಚಾಟ್ ಮುಚ್ಚಿ" },
    mic:     { en: "Speak your question", kn: "ಮಾತನಾಡಿ ಕೇಳಿ" },
    listen:  { en: "Listening… speak now", kn: "ಕೇಳುತ್ತಿದ್ದೇನೆ… ಈಗ ಮಾತನಾಡಿ" },
    nomic:   { en: "Voice input is not supported in this browser. Please use Chrome or Edge, or type your question.", kn: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಸಾಧ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು Chrome ಅಥವಾ Edge ಬಳಸಿ, ಅಥವಾ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ." },
    micerr:  { en: "I could not hear you. Please try again, or type your question.", kn: "ನನಗೆ ಕೇಳಿಸಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ." },
    micdeny: { en: "Microphone is blocked. Allow microphone in the browser address bar, or type your question.", kn: "ಮೈಕ್ರೋಫೋನ್ ನಿರ್ಬಂಧಿತವಾಗಿದೆ. ಬ್ರೌಸರ್‌ನ ವಿಳಾಸ ಪಟ್ಟಿಯಲ್ಲಿ ಅನುಮತಿ ನೀಡಿ, ಅಥವಾ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ." },
    speak:   { en: "Listen", kn: "ಕೇಳಿ" },
    stop:    { en: "Stop", kn: "ನಿಲ್ಲಿಸಿ" },
    auto:    { en: "Read answers aloud", kn: "ಉತ್ತರ ಓದಿ ಹೇಳು" },
    novoice: { en: "Note: this device has no Kannada voice, so I cannot read Kannada aloud. You can still read the answer on screen. (On Android: Settings > Language > Text-to-speech.)", kn: "ಸೂಚನೆ: ಈ ಸಾಧನದಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಕನ್ನಡದಲ್ಲಿ ಓದಿ ಹೇಳಲು ಆಗುವುದಿಲ್ಲ. ಉತ್ತರವನ್ನು ಪರದೆಯಲ್ಲಿ ಓದಬಹುದು. (ಆಂಡ್ರಾಯ್ಡ್: Settings > Language > Text-to-speech.)" },
    nospeech:{ en: "This browser cannot read aloud. You can read the answers on screen.", kn: "ಈ ಬ್ರೌಸರ್ ಓದಿ ಹೇಳಲು ಸಾಧ್ಯವಿಲ್ಲ. ಉತ್ತರವನ್ನು ಪರದೆಯಲ್ಲಿ ಓದಿ." },
    safety:  { en: "🔒 Never type your OTP, PIN, card number or password here.", kn: "🔒 ಇಲ್ಲಿ OTP, ಪಿನ್, ಕಾರ್ಡ್ ನಂಬರ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಬರೆಯಬೇಡಿ." },
    sens:    { en: "⚠️ Please do not type your OTP, PIN, card number or password anywhere, not even here. No real bank or helper will ask for it. Ask me your question without those details.", kn: "⚠️ ದಯವಿಟ್ಟು ನಿಮ್ಮ OTP, ಪಿನ್, ಕಾರ್ಡ್ ನಂಬರ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಎಲ್ಲಿಯೂ ಬರೆಯಬೇಡಿ, ಇಲ್ಲಿಯೂ ಬೇಡ. ಯಾವ ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸಹಾಯಕರೂ ಅದನ್ನು ಕೇಳುವುದಿಲ್ಲ. ಆ ವಿವರಗಳಿಲ್ಲದೆ ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಕೇಳಿ." },
    fallback:{ en: "Sorry, I do not have an answer for that yet. 🙏 Please ask your nearest bank branch, or for fraud help call 1930. You can also tap one of these questions:", kn: "ಕ್ಷಮಿಸಿ, ಇದಕ್ಕೆ ನನ್ನ ಬಳಿ ಇನ್ನೂ ಉತ್ತರ ಇಲ್ಲ. 🙏 ದಯವಿಟ್ಟು ಹತ್ತಿರದ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಕೇಳಿ, ಮೋಸದ ಸಹಾಯಕ್ಕೆ 1930 ಗೆ ಕರೆ ಮಾಡಿ. ಈ ಪ್ರಶ್ನೆಗಳಲ್ಲಿ ಒಂದನ್ನು ಒತ್ತಬಹುದು:" },
    more:    { en: "You may also ask:", kn: "ನೀವು ಇದನ್ನೂ ಕೇಳಬಹುದು:" }
  };

  function L() { return (window.currentLang === "kn" || (typeof currentLang !== "undefined" && currentLang === "kn")) ? "kn" : "en"; }
  function t(key) { return T[key][L()]; }

  /* ---------- Matching ---------- */
  function norm(s) { return " " + String(s).toLowerCase().replace(/[?.!,;:()"']/g, " ").replace(/\s+/g, " ") + " "; }

  function looksSensitive(text) {
    // 4-6 digit group, or long digit strings (card numbers), or "my otp is"
    return /\b\d{4,6}\b/.test(text) || /\d[\d\s-]{11,}\d/.test(text) || /(my|ನನ್ನ)\s*(otp|pin|password|cvv|ಪಿನ್|ಓಟಿಪಿ|ಒಟಿಪಿ)\s*(is|ಎಂದರೆ|:|=)/i.test(text);
  }

  function findAnswer(text) {
    var q = norm(text);
    var best = null, bestScore = 0;
    KB.forEach(function (e) {
      var score = 0;
      e.k.forEach(function (kw) {
        var k = kw.toLowerCase();
        if (q.indexOf(k) !== -1) {
          // longer, more specific keywords score higher; whole phrases score highest
          score += Math.min(k.trim().length, 14) + (k.indexOf(" ") > 0 ? 4 : 0);
        }
      });
      // greetings should not win over real questions
      if ((e.id === "hello" || e.id === "thanks") && score > 0 && q.trim().split(" ").length > 4) score = 0;
      if (score > bestScore) { bestScore = score; best = e; }
    });
    return bestScore >= 3 ? best : null;
  }

  function relatedChips(exceptId) {
    var out = [];
    CHIP_ORDER.forEach(function (id) { if (id !== exceptId && out.length < 3) out.push(id); });
    return out;
  }
  function entry(id) { for (var i = 0; i < KB.length; i++) if (KB[i].id === id) return KB[i]; }

  /* ---------- UI ---------- */
  var css = [
    ".mmc-fab{position:fixed;right:18px;bottom:18px;z-index:9998;display:flex;align-items:center;gap:8px;padding:14px 20px;min-height:56px;border:0;border-radius:999px;background:linear-gradient(135deg,#1d4ed8,#2563eb 55%,#38bdf8);color:#fff;font:600 17px/1 Poppins,system-ui,sans-serif;box-shadow:0 10px 28px rgba(29,78,216,.45);cursor:pointer;transition:transform .2s,box-shadow .2s}",
    ".mmc-fab:hover{transform:translateY(-2px);box-shadow:0 14px 32px rgba(29,78,216,.55)}",
    ".mmc-fab:focus-visible,.mmc-panel button:focus-visible,.mmc-panel input:focus-visible{outline:3px solid #fbbf24;outline-offset:2px}",
    ".mmc-fab .mmc-ico{font-size:24px}",
    ".mmc-panel{position:fixed;right:18px;bottom:18px;z-index:9999;width:390px;max-width:calc(100vw - 24px);height:600px;max-height:calc(100vh - 36px);display:none;flex-direction:column;background:rgba(255,255,255,.97);border:1px solid rgba(37,99,235,.25);border-radius:22px;box-shadow:0 24px 60px rgba(15,23,42,.35);overflow:hidden;font-family:Poppins,system-ui,sans-serif;color:#0f172a}",
    ".mmc-panel.open{display:flex;animation:mmcIn .25s ease}",
    "@keyframes mmcIn{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}",
    ".mmc-head{display:flex;align-items:center;gap:10px;padding:14px 14px 12px 16px;background:linear-gradient(135deg,#1e40af,#2563eb 60%,#38bdf8);color:#fff}",
    ".mmc-head .mmc-av{font-size:28px;line-height:1}",
    ".mmc-head .mmc-tt{flex:1;min-width:0}",
    ".mmc-head .mmc-tt b{display:block;font-size:17px}",
    ".mmc-head .mmc-tt span{font-size:13px;opacity:.9}",
    ".mmc-x{border:0;background:rgba(255,255,255,.2);color:#fff;width:44px;height:44px;border-radius:50%;font-size:22px;cursor:pointer}",
    ".mmc-x:hover{background:rgba(255,255,255,.35)}",
    ".mmc-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 14px;background:#eff6ff;font-size:14px;border-bottom:1px solid #dbeafe}",
    ".mmc-bar label{display:flex;align-items:center;gap:8px;cursor:pointer;min-height:36px}",
    ".mmc-bar input{width:20px;height:20px}",
    ".mmc-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#f8fafc;scroll-behavior:smooth}",
    ".mmc-msg{max-width:88%;padding:11px 14px;border-radius:16px;font-size:16px;line-height:1.55;white-space:pre-wrap;word-wrap:break-word}",
    ".mmc-bot{align-self:flex-start;background:#fff;border:1px solid #dbeafe;border-bottom-left-radius:4px}",
    ".mmc-me{align-self:flex-end;background:#2563eb;color:#fff;border-bottom-right-radius:4px}",
    ".mmc-warn{align-self:stretch;max-width:100%;background:#fef3c7;border:1px solid #fcd34d;color:#78350f;font-size:15px}",
    ".mmc-act{margin-top:8px;display:flex;gap:8px;flex-wrap:wrap}",
    ".mmc-spk{border:1px solid #93c5fd;background:#eff6ff;color:#1d4ed8;border-radius:999px;padding:8px 14px;min-height:40px;font:600 14px Poppins,system-ui,sans-serif;cursor:pointer}",
    ".mmc-spk:hover{background:#dbeafe}",
    ".mmc-chips{display:flex;flex-wrap:wrap;gap:8px;align-self:stretch}",
    ".mmc-chip{border:1px solid #93c5fd;background:#fff;color:#1e3a8a;border-radius:14px;padding:10px 13px;min-height:44px;font:500 15px/1.35 Poppins,system-ui,sans-serif;cursor:pointer;text-align:left}",
    ".mmc-chip:hover{background:#eff6ff;border-color:#2563eb}",
    ".mmc-hint{font-size:13px;color:#475569;padding:6px 14px 0;background:#fff}",
    ".mmc-form{display:flex;gap:8px;padding:10px 12px 12px;background:#fff;align-items:center}",
    ".mmc-in{flex:1;min-width:0;border:2px solid #bfdbfe;border-radius:14px;padding:12px;font:16px Poppins,system-ui,sans-serif;min-height:48px}",
    ".mmc-in:focus{border-color:#2563eb;outline:none}",
    ".mmc-btn{border:0;border-radius:14px;min-width:48px;min-height:48px;padding:0 14px;font:600 16px Poppins,system-ui,sans-serif;cursor:pointer}",
    ".mmc-send{background:#2563eb;color:#fff}",
    ".mmc-send:hover{background:#1d4ed8}",
    ".mmc-mic{background:#eff6ff;color:#1d4ed8;border:2px solid #93c5fd;font-size:22px}",
    ".mmc-mic.rec{background:#dc2626;color:#fff;border-color:#dc2626;animation:mmcPulse 1s infinite}",
    "@keyframes mmcPulse{0%{box-shadow:0 0 0 0 rgba(220,38,38,.5)}100%{box-shadow:0 0 0 14px rgba(220,38,38,0)}}",
    ".mmc-status{font-size:14px;color:#b91c1c;padding:0 14px 6px;background:#fff;min-height:0}",
    "@media (max-width:520px){.mmc-panel{right:0;bottom:0;width:100vw;max-width:100vw;height:100dvh;max-height:100dvh;border-radius:0}.mmc-fab{right:12px;bottom:12px;padding:14px 16px}}",
    "@media (prefers-reduced-motion:reduce){.mmc-panel.open{animation:none}.mmc-fab,.mmc-log{transition:none;scroll-behavior:auto}.mmc-mic.rec{animation:none}}"
  ].join("\n");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  var fab = el("button", "mmc-fab"); fab.type = "button";
  var fabIco = el("span", "mmc-ico", "💬"), fabTxt = el("span", "", "");
  fab.appendChild(fabIco); fab.appendChild(fabTxt);

  var panel = el("div", "mmc-panel"); panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "MoneyMate chat helper");
  var head = el("div", "mmc-head");
  head.appendChild(el("div", "mmc-av", "🤖"));
  var tt = el("div", "mmc-tt"); var ttB = el("b"); var ttS = el("span"); tt.appendChild(ttB); tt.appendChild(ttS); head.appendChild(tt);
  var xBtn = el("button", "mmc-x", "✕"); xBtn.type = "button"; head.appendChild(xBtn);

  var bar = el("div", "mmc-bar");
  var autoLbl = el("label"); var autoCb = el("input"); autoCb.type = "checkbox"; autoCb.checked = true;
  var autoTxt = el("span"); autoLbl.appendChild(autoCb); autoLbl.appendChild(autoTxt); bar.appendChild(autoLbl);
  var stopBtn = el("button", "mmc-spk"); stopBtn.type = "button"; stopBtn.style.display = "none"; bar.appendChild(stopBtn);

  var log = el("div", "mmc-log"); log.setAttribute("aria-live", "polite");
  var status = el("div", "mmc-status");
  var hint = el("div", "mmc-hint");
  var form = el("form", "mmc-form");
  var input = el("input", "mmc-in"); input.type = "text"; input.autocomplete = "off"; input.maxLength = 200;
  var micBtn = el("button", "mmc-btn mmc-mic", "🎤"); micBtn.type = "button";
  var sendBtn = el("button", "mmc-btn mmc-send"); sendBtn.type = "submit";
  form.appendChild(input); form.appendChild(micBtn); form.appendChild(sendBtn);

  [head, bar, log, status, hint, form].forEach(function (n) { panel.appendChild(n); });
  document.body.appendChild(fab); document.body.appendChild(panel);

  /* ---------- Speech output ---------- */
  var synth = window.speechSynthesis || null;
  var voices = [];
  function loadVoices() { if (synth) voices = synth.getVoices() || []; }
  if (synth) { loadVoices(); if (synth.addEventListener) synth.addEventListener("voiceschanged", loadVoices); }

  function pickVoice(lang) {
    var want = lang === "kn" ? "kn" : "en";
    var best = null;
    voices.forEach(function (v) {
      var l = (v.lang || "").toLowerCase().replace("_", "-");
      if (l.indexOf(want) === 0) {
        if (!best) best = v;
        if (want === "en" && l === "en-in") best = v;
        if (want === "kn" && l === "kn-in") best = v;
      }
    });
    return best;
  }

  var noVoiceShown = false;
  function stripForSpeech(s) { return s.replace(/[🔒⚠️👋😊🙏🤖💬]/g, "").replace(/\bRs\b/g, "rupees").replace(/\s+/g, " "); }

  function speak(text, lang) {
    if (!synth) { setStatus(t("nospeech")); return; }
    stopSpeak();
    loadVoices();
    var v = pickVoice(lang);
    if (lang === "kn" && !v) {
      // Chrome on Android may still speak kn-IN with the system voice even if the list is empty
      if (!noVoiceShown) { addBot(t("novoice"), { noSpeak: true, warn: true }); noVoiceShown = true; }
      return;
    }
    var u = new SpeechSynthesisUtterance(stripForSpeech(text));
    u.lang = lang === "kn" ? "kn-IN" : "en-IN";
    if (v) u.voice = v;
    u.rate = 0.92;
    u.onstart = function () { stopBtn.style.display = ""; };
    u.onend = u.onerror = function () { stopBtn.style.display = "none"; };
    try { synth.speak(u); } catch (e) { setStatus(t("nospeech")); }
  }
  function stopSpeak() { if (synth) { try { synth.cancel(); } catch (e) {} } stopBtn.style.display = "none"; }

  function setStatus(msg) { status.textContent = msg || ""; }

  /* ---------- Messages ---------- */
  function scrollDown() { log.scrollTop = log.scrollHeight; }

  function addMe(text) { var m = el("div", "mmc-msg mmc-me", text); log.appendChild(m); scrollDown(); }

  function addBot(text, opts) {
    opts = opts || {};
    var m = el("div", "mmc-msg mmc-bot" + (opts.warn ? " mmc-warn" : ""));
    m.appendChild(document.createTextNode(text));
    if (!opts.noSpeak) {
      var act = el("div", "mmc-act");
      var b = el("button", "mmc-spk", "🔊 " + t("speak")); b.type = "button";
      var lang = L();
      b.addEventListener("click", function () { speak(text, lang); });
      act.appendChild(b); m.appendChild(act);
    }
    log.appendChild(m); scrollDown();
    return m;
  }

  function addChips(ids, label) {
    if (label) { var lb = el("div", "mmc-hint", label); lb.style.background = "transparent"; lb.style.padding = "0 2px"; log.appendChild(lb); }
    var wrap = el("div", "mmc-chips");
    ids.forEach(function (id) {
      var e = entry(id); if (!e || !e.chip) return;
      var c = el("button", "mmc-chip", e.chip[L()]); c.type = "button";
      c.addEventListener("click", function () { ask(e.chip[L()], id); });
      wrap.appendChild(c);
    });
    log.appendChild(wrap); scrollDown();
  }

  function ask(text, forcedId) {
    text = (text || "").trim();
    if (!text) return;
    stopSpeak();
    addMe(text);
    input.value = "";
    if (!forcedId && looksSensitive(text)) { addBot(t("sens"), { warn: true, noSpeak: true }); return; }
    var e = forcedId ? entry(forcedId) : findAnswer(text);
    window.setTimeout(function () {
      if (e) {
        var ans = e.a[L()];
        addBot(ans);
        if (autoCb.checked) speak(ans, L());
        if (e.id !== "hello" && e.id !== "thanks") addChips(relatedChips(e.id), t("more"));
      } else {
        addBot(t("fallback"), { noSpeak: true });
        addChips(CHIP_ORDER.slice(0, 5));
      }
    }, 250);
  }

  /* ---------- Speech input ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var rec = null, recording = false;
  function stopRec() { if (rec) { try { rec.stop(); } catch (e) {} } recording = false; micBtn.classList.remove("rec"); }
  micBtn.addEventListener("click", function () {
    setStatus("");
    if (!SR) { setStatus(t("nomic")); return; }
    if (recording) { stopRec(); return; }
    stopSpeak();
    rec = new SR();
    rec.lang = L() === "kn" ? "kn-IN" : "en-IN";
    rec.interimResults = true; rec.maxAlternatives = 1; rec.continuous = false;
    var heard = "", failed = false;
    rec.onstart = function () { recording = true; micBtn.classList.add("rec"); setStatus(t("listen")); status.style.color = "#1d4ed8"; };
    rec.onresult = function (ev) {
      // Join everything heard so far; show it in the box, but send only when the mic stops
      var txt = "";
      for (var i = 0; i < ev.results.length; i++) txt += ev.results[i][0].transcript + " ";
      heard = txt.replace(/\s+/g, " ").trim();
      input.value = heard;
    };
    rec.onerror = function (ev) {
      failed = true;
      status.style.color = "#b91c1c";
      setStatus(ev && (ev.error === "not-allowed" || ev.error === "service-not-allowed") ? t("micdeny") : t("micerr"));
    };
    rec.onend = function () {
      recording = false; micBtn.classList.remove("rec");
      status.style.color = "#b91c1c";
      if (!failed) {
        setStatus("");
        if (heard) ask(heard); else setStatus(t("micerr"));
      }
      input.value = "";
    };
    try { rec.start(); } catch (e) { setStatus(t("micerr")); }
  });

  /* ---------- Wiring ---------- */
  function labels() {
    fabTxt.textContent = t("open");
    fab.setAttribute("aria-label", t("openAria"));
    ttB.textContent = t("title"); ttS.textContent = t("sub");
    xBtn.setAttribute("aria-label", t("close"));
    autoTxt.textContent = "🔊 " + t("auto");
    stopBtn.textContent = "⏹ " + t("stop");
    input.placeholder = t("ph");
    sendBtn.textContent = t("send");
    micBtn.setAttribute("aria-label", t("mic")); micBtn.title = t("mic");
    hint.textContent = t("safety");
  }

  var started = false;
  function start() {
    if (started) return; started = true;
    addBot(entry("hello").a[L()], { noSpeak: true });
    addChips(CHIP_ORDER);
  }
  function openPanel() {
    panel.classList.add("open"); fab.style.display = "none"; start(); labels();
    window.setTimeout(function () { input.focus(); }, 50);
  }
  function closePanel() { panel.classList.remove("open"); fab.style.display = ""; stopSpeak(); stopRec(); fab.focus(); }

  fab.addEventListener("click", openPanel);
  xBtn.addEventListener("click", closePanel);
  stopBtn.addEventListener("click", stopSpeak);
  form.addEventListener("submit", function (ev) { ev.preventDefault(); ask(input.value); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && panel.classList.contains("open")) closePanel(); });

  // Follow the site's language button: restart the chat in the new language
  document.addEventListener("click", function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest(".lang-btn") : null;
    if (!b) return;
    window.setTimeout(function () {
      labels(); stopSpeak(); stopRec(); setStatus("");
      noVoiceShown = false;
      if (started) { log.innerHTML = ""; started = false; start(); }
    }, 80);
  });

  labels();
  if (!synth) { /* speech output not supported: hide the read-aloud switch */ autoLbl.style.display = "none"; autoCb.checked = false; }
  if (!SR) micBtn.title = t("nomic");
})();
