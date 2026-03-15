const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()
const authRoute = require('./routes/auth')
const dashboardRoute = require('./routes/dashboard')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Hello, this is backend.')
})

app.use('/api/auth', authRoute)

app.use('/api', dashboardRoute)

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Mongo DB connected. ')

        app.listen(process.env.PORT, () => {
            console.log(`Server is running: http://localhost:${process.env.PORT}`)
        })
    })
    .catch((err) => {
        console.log(`DB didn't connect. Error: ${err}`)
    })

