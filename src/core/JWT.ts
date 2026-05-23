import { sign, verify } from 'jsonwebtoken';
import { Config } from '../config';
import { InternalError, BadTokenError, TokenExpiredError } from './ApiError';

class JwtPayload {
  aud: string;
  sub: string;
  iss: string;
  iat: number;
  exp: number;
  prm: string;

  constructor(
    issuer: string,
    audience: string,
    subject: string,
    param: string,
    validity: number,
  ) {
    this.iss = issuer;
    this.aud = audience;
    this.sub = subject;
    this.iat = Math.floor(Date.now() / 1000);
    this.exp = this.iat + validity;
    this.prm = param;
  }
}

function readPublicKey(): string {
  const cert = Config.JWT_PUBLIC_KEY;
  if (!cert) throw new InternalError('JWT public key not configured');
  return cert;
}

function readPrivateKey(): string {
  const cert = Config.JWT_PRIVATE_KEY;
  if (!cert) throw new InternalError('JWT private key not configured');
  return cert;
}

async function encode(payload: JwtPayload): Promise<string> {
  const cert = readPrivateKey();
  // @ts-ignore
  return sign({ ...payload }, cert, { algorithm: 'RS256' });
}

/**
 * This method checks the token and returns the decoded data when token is valid in all respect
 */
async function validate(token: string): Promise<JwtPayload> {
  const cert = readPublicKey();
  try {
    // @ts-ignore
    return verify(token, cert) as JwtPayload;
  } catch (e: any) {
    if (e && e.name === 'TokenExpiredError') throw new TokenExpiredError();
    // throws error if the token has not been encrypted by the private key
    throw new BadTokenError();
  }
}

/**
 * Returns the decoded payload if the signature is valid even if it is expired
 */
async function decode(token: string): Promise<JwtPayload> {
  const cert = readPublicKey();
  try {
    // @ts-ignore
    return verify(token, cert, {
      ignoreExpiration: true,
    }) as JwtPayload;
  } catch (e) {
    throw new BadTokenError();
  }
}

export { JwtPayload };
export default {
  encode,
  validate,
  decode,
};
