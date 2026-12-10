import { envs } from "../config/envs.config.js";
import bcrypt from "bcrypt";

const saltRounds = envs.saltrounds;

export const hashPassword = async (password) => {
  if (typeof password !== "string") {
    throw new Error("Yeu cau kieu du lieu password phai la String!");
  }
  return bcrypt.hash(password, saltRounds);
};
