const jwt = require("jsonwebtoken");
const SECRET_KEY = "mysecretkey";

function authMiddleware(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "No token, access denied" });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;

  
    console.log(` User: ${decoded.email} | Method: ${req.method} | URL: ${req.originalUrl}`);

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

module.exports = { authMiddleware };
