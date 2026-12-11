import express from "express";
import users from "./data/users.json" with { type: "json" };

const app = express();
const PORT = 8000;
// home page
app.get("/", (req, res) => {
  console.log(req.url);
  res.send("Welcome Home");
});
// user by id
app.get("/api/users/:id", (req, res) => {
  const ID = Number(req.params.id);
  if (ID > 0 && Number.isInteger(ID)) {
    const user = users.find((user) => user.id === ID);
    if (!user) {
      res.status(404).send(`user with this id: ${ID} is Not found`);
    }
    res.json(user);
  } else {
    res.status(400).send("Bad request");
  }
});

// all users
app.get("/api/users", (req, res) => {
  console.log(`Url :${req.url}`);
  res.status(200).json(users);
});

// query filtration
app.get("/api/users", (req, res) => {
  console.log(`Url :${req.url}`);
  const userName = req.query.name;
  const queryUser = users.find((user) => user.name === userName);
  console.log(`Your query name injected is ${userName}`);
  if (!queryUser) {
    res.status(404).send(`user with this Name:${userName} is Not Found`);
  }
  res.json(queryUser);
});

app.listen(PORT, () => {
  console.log(`server running on PORT:${PORT}`);
});
