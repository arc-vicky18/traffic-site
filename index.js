const express = require("express");
const app = express();

app.get("/", (req, res) => {
  console.log("Visitor received");

  console.log({
    ip: req.headers["x-forwarded-for"] || req.socket.remoteAddress,
    userAgent: req.headers["user-agent"],
    referer: req.headers["referer"] || "none",
    time: new Date().toISOString()
  });

  res.redirect("https://example.com");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
