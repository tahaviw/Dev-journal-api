import express from "express";
import users from "./data/users.json" with { type: "json" };
import posts from "./data/journal.json" with { type: "json" };

const app = express();
const PORT = 8000;

// JSON middleware
app.use(express.json());
// Urlencoded middleware
app.use(express.urlencoded({ extended: false }));
// Middle Ware
const UrlMiddleware = (req, res, next) => {
  // this isGreen color :'\x1b[32m%s\x1b[0m'
  console.log("\x1b[32m%s\x1b[0m", `Methode:${req.method}`);
  console.log("\x1b[32m%s\x1b[0m", `Url:${req.url}`);
  next();
};
app.use(UrlMiddleware);
// home page
app.get("/", (req, res) => {
  res.send("Welcome Home");
});
// user by id
app.get("/api/users/:id", (req, res) => {
  const ID = Number(req.params.id);
  if (ID > 0 && Number.isInteger(ID)) {
    const user = users.find((user) => user.id === ID);
    if (!user) {
      return res.status(404).send(`user with this id: ${ID} is Not found`);
    }
    res.json(user);
  } else {
    res.status(400).send("Bad request");
  }
});

// all users
app.get("/api/users", (req, res) => {
  // Apply middleware
  if (req.query.name) {
    // query filtration
    const userName = req.query.name;
    const queryUser = users.filter(
      (user) => user.name.toLowerCase() === userName.toLowerCase(), // we used toLowerCase() to see if they match despite capital differences
    );
    // check userName and queryUser
    console.log(queryUser);
    console.log("type of queryUser:", typeof queryUser);
    console.log(`Your query name injected is ${userName}`);
    // conditions
    if (queryUser.length != 0) {
      res.json(queryUser);
      return;
    } else if (userName) {
      res.status(404).send(`user with this Name:${userName} is Not Found`);
      return;
    }
  } else {
    res.status(200).json(users);
    return;
  }
});

// all posts
app.get("/api/posts", (req, res) => {
  res.status(200).json(posts);
});

// Get posts By ID
app.get("/api/posts/:id", (req, res) => {
  const ID = Number(req.params.id);
  if (ID > 0 && Number.isInteger(ID)) {
    const post = posts.find((post) => Number(post.id) === ID);
    if (!post) {
      return res.status(404).send(`post with this id: ${ID} is Not found`);
    }
    res.json(post);
  } else {
    res.status(400).send("Bad request");
  }
});

// POST request
app.post("/api/posts/", (req, res) => {
  console.log("Request Body =", req.body);
  if (!req.body) {
    console.log(`Nothing To Add :Title & Content Missing !!`);
    return res.status(400).send(`Enter a Title and Content`);
  }
  const newPost = {
    id: posts.length + 1,
    // .trim() remove empty spaces from a string so a value filled with space is considered empty
    title: req.body.title.trim(),
    content: req.body.content.trim(),
  };

  if (newPost.content === "" && newPost.title === "") {
    console.log(`Title & Content Missing !!`);
    return res.status(400).send(`Enter a Title and Content`);
  } else if (!newPost.content || newPost.content === "") {
    console.log(`Content's Missing !!`);
    return res.status(400).send(`Enter a Content`);
  } else if (!newPost.title || newPost.title === "") {
    console.log(`Title's Missing !!`);
    return res.status(400).send(`Enter a Title`);
  }
  posts.push(newPost);
  console.log(`Post Id:${newPost.id} added Succefully !`);
  res.status(201).json(newPost);
});

// PUT request
app.put("/api/posts/:id", (req, res) => {
  const ID = Number(req.params.id);
  if (ID > 0 && Number.isInteger(ID)) {
    const post = posts.find((post) => Number(post.id) === ID);
    if (!post) {
      return res.status(404).send(`post with this id: ${ID} is Not found`);
    }
    const changedTitle = req.body.title.trim();
    const changedContent = req.body.content.trim();

    if (changedContent === "" && changedTitle === "") {
      console.log(`Title & Content Missing !!`);
      return res.status(400).send(`Enter a Title and Content`);
    } else if (!changedContent || changedContent === "") {
      console.log(`Content's Missing !!`);
      return res.status(400).send(`Enter a Content`);
    } else if (!changedTitle || changedTitle === "") {
      console.log(`Title's Missing !!`);
      return res.status(400).send(`Enter a Title`);
    }
    post.title = changedTitle;
    post.content = changedContent;
    console.log("Changes Done");
    res.json(post);
  } else {
    res.status(400).send("Bad request");
  }
});

// launch Server
app.listen(PORT, () => {
  console.log(`server running on PORT:${PORT}`);
});
