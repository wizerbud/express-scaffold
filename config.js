import {fileURLToPath} from 'url'
import {create} from "express-handlebars"
import viewHelpers from "./lib/helpers/viewHelpers.js";
import * as path from 'node:path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export const port = process.env.PORT || 3000
export const resolvePath = (relativePath) => path.join(__dirname, relativePath)

// view config
export const hbs = create({
    extname: '.hbs',
    defaultLayout: 'main',
    helpers: viewHelpers
})
