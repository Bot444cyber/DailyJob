import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';

// Configure environment variables
dotenv.config();

interface TokenPayload {
  role: string;
  name: string;
  userId: string | number;
}

interface GenerateTokenOptions {
  expiresIn?: string;
  algorithm?: jwt.Algorithm;
  issuer?: string;
  audience?: string;
}

function GenerateToken(payload: TokenPayload): string {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET environment variable not set');
  }

  const Token =  jwt.sign(payload, process.env.JWT_SECRET as jwt.Secret, {
    expiresIn: '1h',
    algorithm: 'HS256',
    issuer: 'your-app-name',
    audience: 'client-app'
  } as jwt.SignOptions);

  return Token;
}

export default GenerateToken;

