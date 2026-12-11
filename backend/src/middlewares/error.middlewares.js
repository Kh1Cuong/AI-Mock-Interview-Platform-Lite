import { AppError } from "../utils/appError.utils.js";

export const errorMiddleware = (err, req, res, next) => {
  if (err instanceof AppError) {
    return res
      .status(err.statusCode)
      .json({ message: err.message, success: false });
  }
  console.error(err);
  return res.status(500).json({
    message: "Loi he thong, vui long thu lai sau",
    success: false,
  });
};
