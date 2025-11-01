import express from "express";

const router = express.Router()

router.get('/', (req, res) => {
    res.render('users/all')
})

export default router