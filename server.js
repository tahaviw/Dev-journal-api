import express from 'express'
import path from 'path'
const app = express()
const PORT = 8000

app.get('/', (req, res) => {
    console.log(req.method)
    res.send('Welcome Home')
})

app.listen(PORT, () => { 
    console.log(`server running on PORT:${PORT}`) 
})