import crypto from 'crypto';
import fs from 'fs';

const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', {
  modulusLength: 2048,
  publicKeyEncoding: {
    type: 'pkcs1',
    format: 'pem',
  },
  privateKeyEncoding: {
    type: 'pkcs1',
    format: 'pem',
  },
});

fs.mkdirSync('keys', { recursive: true });
fs.writeFileSync('keys/public.pem', publicKey);
fs.writeFileSync('keys/private.pem', privateKey);

const toEnv = (pem) => JSON.stringify(pem.trim());
console.log('\nAdd to .env:\n');
console.log(`JWT_PRIVATE_KEY=${toEnv(privateKey)}`);
console.log(`JWT_PUBLIC_KEY=${toEnv(publicKey)}`);
