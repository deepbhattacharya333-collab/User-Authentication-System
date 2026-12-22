import jwt from 'jsonwebtoken';

export function createAccessToken(user) {
  return jwt.sign(
    { role: user.role, tokenVersion: user.tokenVersion },
    process.env.JWT_SECRET,
    {
      subject: user._id.toString(),
      expiresIn: process.env.JWT_EXPIRES_IN || '7d'
    }
  );
}
