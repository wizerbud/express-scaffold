import express from "express"
import morgan from "morgan"
import cookeParser from "cookie-parser"

import {port, hbs, resolvePath} from './config.js'
import error from "./lib/handlers/errors.js";
import indexRoute from "./lib/handlers/index.js";
import usersRoute from "./lib/handlers/users.js";

const app = express()
app.engine('hbs', hbs.engine)
app.set('view engine', 'hbs')
app.set('views', resolvePath('views'))

app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookeParser())
app.use(express.static(resolvePath('public')))

// routes here
app.use('/', indexRoute)
app.use('/users', usersRoute)

// error handlers
app.use(error.not_found)
app.use(error.server_error)

app.listen(port, () => {
    console.log(`Server started on port ${port}`)
})