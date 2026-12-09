import express from 'express'
import path from 'path'
import fs from 'fs'
// to read throught directories
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()
const PORT = 8000
const users = fs.readFile(path.join(__dirname, 'data', 'users.json'))

console.log(users)
app.get('/', (req, res) => {
    console.log(req.method)
    res.send('Welcome Home')
})

app.listen(PORT, () => { 
    console.log(`server running on PORT:${PORT}`) 
})