import { NextFunction, Request, Response } from "express";

import { UserRepository } from "../repositories/user.repository";
import { verifyToken } from "../utils/jwt";

export const createAuthMiddleware = (usersRepository: UserRepository) =>
  async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    const authHeader = request.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      response.status(401).json({ message: "Missing bearer token." });
      return;
    }

    const token = authHeader.slice("Bearer ".length);

    try {
      const payload = verifyToken(token);
      const user = await usersRepository.findById(payload.sub);

      if (!user) {
        response.status(401).json({ message: "Authenticated user no longer exists." });
        return;
      }

      request.user = {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      };
      next();
    } catch {
      response.status(401).json({ message: "Invalid or expired token." });
    }
  };
