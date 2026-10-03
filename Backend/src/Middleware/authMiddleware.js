import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.accesToken;
    if (!token) {
      return res.status(400).json({ message: "User is not authenticated!" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = decoded;
    next();
  } catch (error) {
    console.error("Error at authMiddleware: ", error);
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};
