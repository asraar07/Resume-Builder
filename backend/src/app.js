const express = require('express')
const cors = require('cors')

const generateRoutes = require('./routes/generate.routes')
const profileRoutes = require('./routes/profile.routes')

require('./config/env')

const app = express()

app.use(cors())
app.use(express.json({ limit: '2mb' }))

app.use('/api', generateRoutes)
app.use('/api', profileRoutes)

module.exports = app
