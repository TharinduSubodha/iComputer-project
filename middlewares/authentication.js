import jwt from "jsonwebtoken";

export default function authenticateUser(req, res, next) {
  console.log("Request received");

  const header = req.header("Authorization");

  if (header != null) {
    const token = header.replace("Bearer ", "");
    console.log(token);

    jwt.verify(token, "iComputersPassKey", (error, decoded) => {
      if (error) {
        res.json({
          message: "Token verification failed. Log in again",
        });
      } else {
        req.user = decoded;
        next();
      }
    });
  } else {
    next();
  }
}
