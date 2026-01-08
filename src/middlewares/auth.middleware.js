const jwt = require('jsonwebtoken');
const JWT_SECRET = 'your_jwt_secret_key'; // Use .env in production

exports.protect = (req,res) =>{
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401)
    .json({ error: 'Access denied. No token provided.' });

    try{
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    }catch(error){
        res.status(401).json({error: "Invalid token"})
    }
};

// Role-based access
exports.authorize = (...roles) => (req, res, next) => {
        if (!roles.includes(req.user.role)) {
        return res.status(403)
        .json({ error: 'Access denied. Insufficient privileges.' });
    }
    next();
};