import { createUser } from "../services/auth.services.js";

export const createUserController = async (req, res, next) => {
  try {
    const { email, password, name } = req.body || {};
    const newUser = await createUser({ email, password, name });

    return res
      .status(201)
      .json({ message: "Tao User Thanh Cong", data: newUser, success: true });
  } catch (error) {
    next(error);
  }
};
