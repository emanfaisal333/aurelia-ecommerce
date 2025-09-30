const jwt = require('jsonwebtoken');


const authMiddleware = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader){
        req.userId = null; 
        return next();
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        
    } catch (error) {
        req.userId = null; 
        // return res.status(403).json({message: "Invalid token "});
    }
     next();

}

// const authMiddleware = (req, res, next) => {

//     const authHeader = req.headers.authorization;

//     if (!authHeader){
//         return res.status(401).json({message: "No token "});
//     }

//     const token = authHeader.split(' ')[1];

//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         req.userId = decoded.userId;
//         return next();
//     } catch (error) {
//         return res.status(403).json({message: "Invalid token "});
//     }

// }

module.exports = authMiddleware;