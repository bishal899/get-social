const jwt = require('jsonwebtoken')

const protectRoute = (req, res, next) => {
    const authString = req.headers.authorization
    if (!authString || !authString.includes('Bearer ')) {
        return res.status(401).json({message: 'Not authorized'})
    }
    
    const token = authString.split(' ')[1]

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)

        // to get the id of the user who is requesting the route
        req.body = decoded

        next()
    } catch (err) {
        res.status(401).json({message: 'Token invalid or expired'})
    }
}

module.exports = protectRoute
