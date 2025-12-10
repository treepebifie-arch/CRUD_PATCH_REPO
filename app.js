const express = require ('express')
const mongoose = require ('mongoose')
const dotenv = require ('dotenv');
const db = require('./config/db');
const morgan = require('morgan');
const router = require('./routes/note.routes');
const app = express()
dotenv.config();

const port = process.env.PORT || 3500

app.use (express.json())
app.use (morgan ('dev'))

app.use ('/api/note', router)


app.get ('/', (req, res) => {
    res.send ('Notepad')
})

app.listen (port, () => {
    db ()
    console.log (`This app is listening on http://localhost:${port}`)
});