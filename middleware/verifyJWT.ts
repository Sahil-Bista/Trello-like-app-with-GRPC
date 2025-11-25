import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';

interface decodedToken extends JwtPayload {
  UserInfo: { user: string };
}

export const verifyJWT = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ msg: 'User unauthorized' });
  }
  const token = header.split(' ')[1];
  const accessTokenSecret = process.env.ACCESS_TOKEN_SECRET;
  if (!accessTokenSecret) {
    return res.status(500).json({ msg: 'User unauthorized' });
  }
  jwt.verify(token, accessTokenSecret, (err, decoded) => {
    if (err || !decoded) {
      return res.status(401).json({ msg: 'User unauthorized' });
    }
    const payload = decoded as decodedToken;
    req.user = payload.UserInfo.user;
    next();
  });
};
