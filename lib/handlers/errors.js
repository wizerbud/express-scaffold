import createHttpError  from "http-errors";

export default {
    not_found: (req, res, next) => {
        next(createHttpError(404, 'Page not found'))
    },
    server_error: (err, req, res, next) => {
        res.locals.message = err.message
        res.locals.error = req.app.get('env') === 'development' ? err : {}
        res.status(err.status || 500)
        res.render('error')
    }
}