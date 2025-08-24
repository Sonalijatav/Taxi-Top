const jwt = require('jsonwebtoken');

function authenticateToken(req, res, next) {
    console.log(req.headers['authorization']);
    const authHeader = req.headers['authorization'];
    console.log('Authorization Header:', authHeader);

    const token = authHeader && authHeader.split(' ')[1];
    console.log(token);
    if (!token) {
        console.error('Token is missing or improperly formatted:', authHeader);
        return res.status(401).json({ message: 'No token provided' });
    }
    

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ message: 'Token is invalid' });
        req.user = user;
        console.log(req.user);
        next();
    });
}

module.exports = authenticateToken;
