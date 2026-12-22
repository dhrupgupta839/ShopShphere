
const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {
        // Cookie ya Authorization header se token lena
        const token =
            req.cookies?.token ||
            req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authentication required. Please login."
            });
        }
        // JWT verify karna
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // User details request mein store karna
        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};

module.exports = authMiddleware;
