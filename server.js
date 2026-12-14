// 1. Load the Express library
const express = require("express");

// 2. Create our server application
const app = express();
const db = require("./database");

// 3. Choose the port (the "door number" of our server)
const PORT = process.env.PORT || 3000;

// 4. Let the server read JSON data sent by the browser (needed later)
app.use(express.json());

// 5. Serve all files inside the "public" folder (our website)
app.use(express.static("public"));

app.use("/api/feedback", require("./routes/feedback"));
app.use("/api/votes", require("./routes/votes"));
app.use("/api/budgets", require("./routes/budgets"));
app.use("/api/tracker", require("./routes/tracker"));

// 6. Start the server
app.listen(PORT, () => {
  console.log("MoneyMate is running at http://localhost:" + PORT);
});

