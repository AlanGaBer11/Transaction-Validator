const express = require("express");
const app = express();

// simular latencias random
function randomDelay() {
  return Math.floor(Math.random() * 200) + 50; // 50–250 ms
}

// Health endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Ready endpoint
app.get("/ready", (req, res) => {
  res.json({ status: "ready" });
});

// Endpoint principal
app.get("/validate", async (req, res) => {
  const delay = randomDelay();
  await new Promise((resolve) => setTimeout(resolve, delay));

  res.json({
    transaction: "valid",
    latency_ms: delay,
  });
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Running on port ${port}`));
