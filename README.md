# 💰 MoneyMate

**Financial Literacy Awareness Website for Rural Households**

MoneyMate is a simple, bilingual (English and Kannada) website that teaches rural families the basics of banking, saving, budgeting, digital payments and online fraud safety. It is designed to be easy to read on a mobile phone or a laptop.

This project was built for the **Community/Societal Project (1BCP308)**, topic #60, at Jain College of Engineering and Technology (Branch: AIML, Semester 3).

## Features

**Learning content**
- Banking basics: account types, ATM, debit card, UPI
- Savings and budgeting: saving habits, needs vs wants, 50/30/20 rule
- Fraud awareness: OTP fraud, fake calls, UPI safety, what to do if cheated (helpline 1930)
- English and Kannada language switch on every page (choice is remembered)
- Monthly budget calculator

**Backend features**
1. **Feedback form:** visitors send a short message and an optional 1 to 5 star rating. It is saved in the database.
2. **Saved budget history:** after using the calculator, a visitor can save the result and see their earlier results. Each browser gets a random ID, so no login is needed and people only see their own history.
3. **Helpful / Not helpful votes:** every learning page has a vote box. The counts are shared by all visitors.

## Technologies Used

| Part | Technology | Why |
|---|---|---|
| Frontend | HTML, CSS, JavaScript | Simple and runs in every browser |
| Server | Node.js + Express | JavaScript on the server, small and beginner-friendly |
| Database | SQLite (built into Node.js, `node:sqlite`) | Stored in a single file, nothing to install or compile |

## How to Run the Project

You need [Node.js](https://nodejs.org) **version 22.13 or newer** (the LTS version is fine). The database is built into Node.js, so `npm install` only downloads Express.

```
git clone https://github.com/aish-0809/moneymate.git
cd moneymate
npm install
node server.js
```

Then open **http://localhost:3000** in your browser. To stop the server, press `Ctrl + C` in the terminal.

The database file `moneymate.db` is created automatically the first time the server starts.

## Folder Structure

```
moneymate/
├── public/               The website (what the browser receives)
│   ├── index.html        Home page
│   ├── banking.html      Banking basics
│   ├── savings.html      Savings, budgeting, calculator, saved history
│   ├── fraud.html        Fraud awareness
│   ├── feedback.html     Feedback form
│   ├── about.html        About the project and team
│   ├── style.css         Main styles (blue theme)
│   ├── script.js         Language switcher and budget calculator
│   ├── feedback.js / feedback.css   Feedback form logic and styles
│   ├── votes.js / votes.css         Helpful / Not helpful box
│   └── budgets.js / budgets.css     Save button and history table
├── routes/               One small file per backend feature
│   ├── feedback.js
│   ├── budgets.js
│   └── votes.js
├── server.js             Starts the Express server
├── database.js           Creates the SQLite database and tables
├── package.json          Project details and list of libraries
└── .gitignore            Files Git should ignore (node_modules, database)
```

## How the Frontend Talks to the Backend

The browser sends a request with `fetch()`, the Express server checks the data, reads or writes the SQLite database, and sends back a reply in JSON.

**GET** means "give me data". **POST** means "here is data, please save it".

| Method | Address | What it does |
|---|---|---|
| POST | `/api/feedback` | Saves a feedback message |
| POST | `/api/budgets` | Saves a calculator result |
| GET | `/api/budgets/:browserId` | Returns the last 10 results of that browser |
| POST | `/api/votes` | Saves a helpful / not helpful vote |
| GET | `/api/votes/:page` | Returns the vote counts for a page |

## Database Tables

- **feedback:** id, name, message, rating, created_at
- **budgets:** id, browser_id, income, needs, wants, savings, created_at
- **votes:** id, page, helpful, created_at

## Safety Measures

- The server checks all incoming data (length limits, valid numbers, allowed page names).
- Database queries use placeholders (`?`), which protects against SQL injection.
- The server calculates savings itself instead of trusting the browser's number.
- No names are required, and the feedback page warns users not to write phone numbers, bank details or OTPs.

## Known Limitations

- Budget history is linked to the browser. If someone clears their browser data or changes phone, the history is not available.
- The "already voted" lock is stored in the browser, so it is a simple check, not a strict one.
- Dates are stored in UTC and may differ by a day from Indian time near midnight.
- There is no admin page yet. Feedback can be viewed through the database (see below).

## Viewing Saved Feedback

With the server stopped, run this in the project folder:

```
node -e "console.log(require('./database').prepare('SELECT * FROM feedback').all())"
```

## Team

| Name | Contribution |
|---|---|
| Aishwarya | Homepage, navigation and design |
| Pragati | Banking and Savings sections |
| Sumaiya | Fraud Awareness section |
| Anum | Language switching and About page |

Backend (Node.js, Express, SQLite) was added after the frontend was completed.

© 2026 MoneyMate | Financial Literacy for Rural Households
