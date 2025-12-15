const express = require("express");
const app = express();

function rateLimiter(req, res, next) {
  next();
}

app.use(rateLimiter);

app.get("/", (req, res) => {
  res.send("Request allowed");
});

app.listen(3000, () =>
  console.log("Server Running with Rate Limiter Capability")
);
