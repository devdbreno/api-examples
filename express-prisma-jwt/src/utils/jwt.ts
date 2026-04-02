import jwt from "jsonwebtoken";

import { config } from "../config";

export type JwtPayload = {
  sub: string;
  email: string;
  name: string;
};

export const signToken = (payload: JwtPayload): string =>
  jwt.sign(payload, config.jwtSecret, {
    expiresIn: "1d"
  });

export const verifyToken = (token: string): JwtPayload =>
  jwt.verify(token, config.jwtSecret) as JwtPayload;
