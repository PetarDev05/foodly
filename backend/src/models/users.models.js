import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    refreshToken: { type: String },
    favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: "Recipe" }],
    saved: [{ type: mongoose.Schema.Types.ObjectId, ref: "Recipe" }],
  },
  { timestamps: true }
);

userSchema.statics.signup = async function (username, email, password) {
  if (!username || !email || !password) {
    throw new Error("All fields must be filled");
  }

  const isUsernameTaken = await this.findOne({ username });

  if (isUsernameTaken) {
    throw new Error("Username is already in use");
  }

  const isValidEmail = validator.isEmail(email);
  const isEmailTaken = await this.findOne({ email });

  if (!isValidEmail) {
    throw new Error("E-mail is not valid");
  }

  if (isEmailTaken) {
    throw new Error("There is already a user with the same e-mail");
  }

  const isValidPassword = validator.isStrongPassword(password);

  if (!isValidPassword) {
    throw new Error("Password is not strong enough");
  }

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);

  const newUser = await this.create({ username, email, password: hash });

  return newUser;
};

userSchema.statics.login = async function (username, password) {
  if (!username || !password) {
    throw new Error("All fields must be filled");
  }

  if (!validator.isStrongPassword(password)) {
    throw new Error("Password is not strong enough");
  }

  const existingUser = await this.findOne({ username });

  if (!existingUser) {
    throw new Error("User not found. Check log in credentials");
  }

  const match = await bcrypt.compare(password, existingUser.password);

  if (!match) {
    throw new Error("User not found. Check log in credentials");
  }

  return existingUser;
};

export default mongoose.model("User", userSchema);
