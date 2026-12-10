import express from "express";
import path from "path";
import users from "./data/users.json" with { type : 'json' }

const app = express();
const PORT = 8000;
// home page
app.get("/", (req, res) => {
    console.log(req.url);
    res.send("Welcome Home");
});

app.get("/api/users/:id", (req,res)=>{
    const ID = Number(req.params.id)
    if (ID > 0 && Number.isInteger(ID)) {
        const user = users.find((user)=> user.id === ID)
        if (!user) {
            res.status(404).send(`user with this id: ${ID} is Not found`)
        }
        res.json(user)
    }else{
        res.status(400).send('Bad request')
    }
})

// all users
app.get("/api/users", (req, res) => {
  console.log(req.url);
  res.status(200).json(users);
});
app.listen(PORT, () => {
  console.log(`server running on PORT:${PORT}`);
});
