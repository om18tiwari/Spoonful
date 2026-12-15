import jwt from "jsonwebtoken";

const secret = () => process.env.JWT_SECRET || "dev_secret";

export const signToken = (user) =>
  jwt.sign({ id: user._id, name: user.name }, secret(), { expiresIn: "7d" });

export const requireAuth = (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: "Please log in first" });
  try {
    req.user = jwt.verify(token, secret());
    next();
  } catch {
    res.status(401).json({ message: "Session expired, please log in again" });
  }
};

// Attaches req.user if a valid token exists, but never blocks.
export const optionalAuth = (req, _res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (token) {
    try {
      req.user = jwt.verify(token, secret());
    } catch {
      /* ignore */
    }
  }
  next();
};
