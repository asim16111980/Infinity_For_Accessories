#!/usr/bin/env node

/**
 * Generate secure random secrets for production deployment
 * Run: node scripts/generate-secrets.js
 */

import { randomBytes } from 'crypto';

function generateSecureSecret(length = 32) {
  return randomBytes(length).toString('hex');
}

console.log('\n🔐 Production Secrets Generator\n');
console.log('⚠️  IMPORTANT: Use these values ONLY in your production environment .env file');
console.log('   Never commit secrets to git!\n');

console.log('📋 Generated Secrets:');
console.log('-'.repeat(60));

const jwtSecret = generateSecureSecret(32);
console.log(`\nJWT_SECRET (32 bytes, hex):`);
console.log(jwtSecret);
console.log(`\nLength: ${jwtSecret.length} characters`);

console.log('\n' + '-'.repeat(60));
console.log('\n💡 Copy these values to your production .env file:\n');

console.log(`JWT_SECRET=${jwtSecret}`);

console.log('\n' + '-'.repeat(60));
console.log('\n✅ Done! Keep these secrets secure.\n');
