import User from "../models/users.models.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/tokens.utils.js";
import jsonwebtoken from "jsonwebtoken";

export const signUpUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = await User.signup(username, email, password);
    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);
    await User.findByIdAndUpdate(user._id, {
      $set: { refreshToken },
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 10 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      username,
      favorites: user.favorites,
      saved: user.saved,
      _id: user._id,
      accessToken,
      message: "User registered successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const logInUser = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.login(username, password);
    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);
    await User.findByIdAndUpdate(user._id, {
      $set: { refreshToken: refreshToken },
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 10 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      username,
      favorites: user.favorites,
      saved: user.saved,
      _id: user._id,
      accessToken,
      message: "User logged in successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const logOutUser = async (req, res) => {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    maxAge: 10 * 24 * 60 * 60 * 1000,
  });
  res.status(200).json({ message: "You logged out successfully" });
};

export const extendSession = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
      throw new Error("Refresh token expired");
    }

    const decoded = jsonwebtoken.verify(
      refreshToken,
      process.env.REFRESH_SECRET
    );

    if (!decoded) {
      throw new Error("Invalid token");
    }

    const userId = decoded._id;

    const user = await User.findById(userId);

    if (!user) {
      throw new Error("Invalid token");
    }

    if (user.refreshToken !== refreshToken) {
      throw new Error("Invalid token");
    }
    const newToken = generateAccessToken(user._id);
    res.status(200).json({
      username: user.username,
      favorites: user.favorites,
      saved: user.saved,
      _id: user._id,
      accessToken: newToken,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
