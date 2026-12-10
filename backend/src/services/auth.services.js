import {
  findAccountByEmail,
  createAccount,
} from "../repositories/user.repository.js";
import { AppError } from "../utils/appError.utils.js";
import { hashPassword } from "../utils/hash.utils.js";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const createUser = async (data) => {
  if (!data || typeof data !== "object") {
    throw new AppError("Du lieu dau vao khong hop le", 400);
  }

  const { email, password, name } = data;

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    typeof name !== "string"
  ) {
    throw new AppError("Email, mat khau va ten phai la chuoi ky tu", 400);
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (!emailRegex.test(normalizedEmail)) {
    throw new AppError("Vui long nhap dung dinh dang email", 400);
  }

  if (password.length < 8 || password.length > 64) {
    throw new AppError("Mat khau phai tu 8 den 64 ky tu", 400);
  }

  const normalizedName = name.trim();
  if (normalizedName.length < 2 || normalizedName.length > 100) {
    throw new AppError("Ten phai tu 2 den 100 ky tu", 400);
  }

  const existingAccount = await findAccountByEmail(normalizedEmail);
  if (existingAccount) {
    throw new AppError("Tai khoan ton tai", 409);
  }

  const passwordHash = await hashPassword(password);

  try {
    const newUser = await createAccount({
      email: normalizedEmail,
      passwordHash,
      name: normalizedName,
    });

    const newAccount = {
      id: newUser._id,
      email: newUser.email,
      name: newUser.name,
      status: newUser.status,
      createdAt: newUser.createdAt,
    };

    return newAccount;
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError("Tai khoan ton tai", 409);
    }
    throw error;
  }
};
