import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { StringValue } from "ms";

export interface TokenPayload {
  userId: string;
  email: string;
  role: string;
}

export const generateToken = (payload: TokenPayload): string => {
  return jwt.sign(payload, env.JWT_SECRET,{ expiresIn:env.JWT_EXPIRE as StringValue });
};

export const verifyToken = (token: string): TokenPayload => {
  return jwt.verify(token, env.JWT_SECRET as jwt.Secret) as TokenPayload;
};
