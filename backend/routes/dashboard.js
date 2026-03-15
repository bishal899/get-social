const express = require('express')
const protectRoute = require('../middleware/authMiddleware')
const router = express.Router()

router.get('/dashboard', protectRoute, (req, res) => {
    res.status(200).json({
        message: 'This is our dashboard',
        userId: req.body.id
    })
})

module.exports = router