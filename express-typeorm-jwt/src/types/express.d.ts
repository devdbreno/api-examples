import type { AuthenticatedUser } from "../utils/authenticated-user";

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export {};
