import express from "express";
import users from "./data/users.json" with { type: "json" };
import posts from "./data/journal.json" with { type: "json" };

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
  // URL
  console.log(`Url :${req.url}`);
  // query filtration
  const userName = req.query.name;
  const queryUser = users.filter(
    (user) => user.name === userName.toLowerCase(), // we used toLowerCase() to see if they match despite capital differences
  );
  // check userName and queryUser
  console.log(queryUser);
  console.log(`Your query name injected is ${userName}`);
  // conditions
  if (queryUser && userName) {
    res.json(queryUser);
    return;
  } else if (!queryUser && userName) {
    res.status(404).send(`user with this Name:${userName} is Not Found`);
    return;
  } else {
    res.status(200).json(users);
    return;
  }
});

// all posts
app.get("/api/posts", (req, res) => {
  res.status(200).json(posts);
});

// JSON middleware
app.use(express.json());
// Urlencoded middleware
app.use(express.urlencoded({ extended: false }));

// POST request
app.post("/api/posts/", (req, res) => {
  console.log(req.body);
  res.status(201).json(req.body.title);
});

// launch Server
app.listen(PORT, () => {
  console.log(`server running on PORT:${PORT}`);
});
