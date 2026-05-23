import { config } from 'dotenv';

config();

const {
  PORT,
  NODE_ENV,
  MONGO_URI,
  JWT_PRIVATE_KEY: jwtPrivateKey,
  JWT_PUBLIC_KEY: jwtPublicKey,
} = process.env;

function parsePem(value: string | undefined, name: string): string {
  if (!value?.trim()) return '';
  const pem = value.replace(/\\n/g, '\n').trim();
  if (pem.startsWith('-----BEGIN') && !pem.includes('-----END')) {
    throw new Error(
      `${name} looks truncated. Dotenv only reads the first line of unquoted values. ` +
        'Use double quotes around the full PEM, or put it on one line with \\n between lines.',
    );
  }
  return pem;
}

export const Config = {
  PORT,
  NODE_ENV,
  MONGO_URI,
  JWT_PRIVATE_KEY: parsePem(jwtPrivateKey, 'JWT_PRIVATE_KEY'),
  JWT_PUBLIC_KEY: parsePem(jwtPublicKey, 'JWT_PUBLIC_KEY'),
};
