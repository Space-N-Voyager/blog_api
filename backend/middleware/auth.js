import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Check header exists
  if(!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  // Extract token
  const token = authHeader.split(" ")[1];

  try {
    // Verify token
    const decoded = jwt.verify(token, "SECRETKEY");

    // Attach user info to request
    req.user = decoded;

    // Role check (ADMIN only)
    if(req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Admin access only" });
    }

    next();
  } catch(err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

export default authMiddleware;