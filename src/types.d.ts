import type { ApiUser } from "./auth";

declare global {
  namespace Express {
    interface Request {
      user?: ApiUser;
    }
  }
}

export {};