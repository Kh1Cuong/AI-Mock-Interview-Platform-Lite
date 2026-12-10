import { User } from "../models/user.models.js";

export const findAccountByEmail = async (email) => {
  return User.findOne({ email: email });
};

export const createAccount = async ({ email, passwordHash, name }) => {
  return User.create({
    email: email,
    passwordHash: passwordHash,
    name: name,
  });
};
