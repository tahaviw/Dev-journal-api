import fs from "fs";
import { v4 as uuid } from "uuid";
import { fileURLToPath } from "url";

// Path Module :
import path from "path"
import today from "./getToday.js"
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ID = uuid()

fs.readFile(path.join(__dirname, "data", "journal.txt"), "utf8", (err, data) => {
  // utf8 turns Buffer into String
  // exemple of buffer : <Buffer 74 61 73 6b...>
  if (err) {
    console.error(err.message);
    return;
  }
  console.log("Todays Tasks:");
  console.log("");
  console.log(data);
},
);
// use fs.appendFile() to add data without deleting everything
//    V
fs.writeFile(path.join(__dirname, "data", "Reply.txt"), `Last login : ${today()} \nId: ${ID}`, (err) => {
  if (err) {
    console.error(err.message);
    return;
  }
  console.log("Writing Complete")
})