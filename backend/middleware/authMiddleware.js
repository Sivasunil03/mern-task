import jwt from "jsonwebtoken";
import User from "../models/User.js";

const authMiddleware = async (req, res, next) => {
  try {
    // 1. Read the Authorization header
    const authHeader = req.headers.authorization;

    // 2. Check whether a Bearer token exists
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      const error = new Error("Authentication required");
      error.statusCode = 401;
      return next(error);
    }

    // 3. Extract the token
    const token = authHeader.split(" ")[1];

    if (!token) {
      const error = new Error("Authentication token missing");
      error.statusCode = 401;
      return next(error);
    }

    // 4. Verify the token signature and expiration
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 5. Find the user associated with this token
    const user = await User.findById(decoded.id);

    if (!user) {
      const error = new Error("User no longer exists");
      error.statusCode = 401;
      return next(error);
    }

    // 6. Attach the authenticated user to the request
    req.user = user;

    // 7. Continue to the next middleware or controller
    next();
  } catch (error) {
    error.statusCode = 401;
    error.message = "Invalid or expired authentication token";
    next(error);
  }
};

export default authMiddleware;
