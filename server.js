const express = require('express')
require('dotenv').config()
const app = express()
const db = require('./config/db')


app.use(express.json())
app.use('/category',require('./routes/api/category.routes'))
app.listen(process.env.PORT,async () => {
    console.log(`server is running on http://127.0.0.1:${process.env.PORT}`);
    await db.connection()
})