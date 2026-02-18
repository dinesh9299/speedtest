const express = require("express");
const cors = require("cors");

const app = express();

// Allow all origins (for speed testing)
app.use(cors());

// Important: Do NOT use bodyParser.json()
// We want raw data stream

app.post("/upload-test", (req, res) => {
  let totalBytes = 0;

  req.on("data", (chunk) => {
    totalBytes += chunk.length;
  });

  req.on("end", () => {
    res.status(200).send("OK");
  });
});

app.get("/ping", (req, res) => {
  res.status(200).send("pong");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Speed test server running on port ${PORT}`);
});
