import { AppError } from '../utils/appError.js';

export function validateRequest(validator) {
  return (req, res, next) => {
    const message = validator(req);

    if (message) {
      next(new AppError(message, 400));
      return;
    }

    next();
  };
}
