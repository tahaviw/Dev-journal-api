import express from "express";
import path from "path";
import users from "./data/users.json" with { type : 'json' }

const app = express();
const PORT = 8000;

app.get("/api/users", (req, res) => {
  console.log(req.url);
  res.send(users);
});

app.get("/", (req, res) => {
  console.log(req.url);
  res.send("Welcome Home");
});

app.listen(PORT, () => {
  console.log(`server running on PORT:${PORT}`);
});
