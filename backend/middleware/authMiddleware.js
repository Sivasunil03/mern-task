import jwt from "jsonwebtoken";
import User from "../models/User.js";

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Check whether the Authorization header exists
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      const error = new Error("Authentication required");
      error.statusCode = 401;
      return next(error);
    }

    // Extract JWT from the Bearer header
    const token = authHeader.split(" ")[1];

    if (!token) {
      const error = new Error("Authentication token missing");
      error.statusCode = 401;
      return next(error);
    }

    // Verify the JWT signature and expiration
    let decoded;

    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      if (
        error instanceof jwt.JsonWebTokenError ||
        error instanceof jwt.TokenExpiredError ||
        error instanceof jwt.NotBeforeError
      ) {
        const authError = new Error("Invalid or expired authentication token");

        authError.statusCode = 401;
        return next(authError);
      }

      return next(error);
    }

    // Find the user associated with the token
    const user = await User.findById(decoded.id);

    if (!user) {
      const error = new Error("User no longer exists");
      error.statusCode = 401;
      return next(error);
    }

    // Attach authenticated user to the request
    req.user = user;

    next();
  } catch (error) {
    // Unexpected errors, such as database failures,
    // are handled by the global error middleware.
    next(error);
  }
};

export default authMiddleware;
