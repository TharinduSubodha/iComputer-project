import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function createUser(req, res) {
  try {
    const passwordHash = bcrypt.hashSync(req.body.password, 10);

    const newUser = new User({
      email: req.body.email,
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      password: passwordHash,
    });

    await newUser.save();
    res.json({
      message: "User created successfully",
    });
  } catch (error) {
    console.error("Error creating user");
    res.json({
      message: "Error creating user",
    });
  }
}

export async function loginUser(req, res) {
  try {
    const user = await User.findOne({
      email: req.body.email,
    });

    console.log(user);

    if (user == null) {
      res.json({
        message: "User not found",
      });
    } else {
      const isPasswordCorrect = bcrypt.compareSync(
        req.body.password,
        user.password,
      );
      if (isPasswordCorrect) {
        const payload = {
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          isAdmin: user.isAdmin,
          isBlocked: user.isBlocked,
          isEmailVerified: user.isEmailVerified,
          image: user.image,
        };

        const token = jwt.sign(payload, "iComputersPassKey", {
          expiresIn: "48h",
        });

        res.json({
          message: "Login successful",
          token: token,
        });
      } else {
        res.json({
          message: "Incorrect password",
        });
      }
    }
  } catch (error) {
    console.error("Error logging in user:", error);
    res.json({
      message: "Error logging in user",
    });
  }
}

export function isAdmin(req, res, next) {
  if (req.user == null) {
    return false;
  }
  if (req.user.isAdmin) {
    return true;
  } else {
    return false;
  }
}
