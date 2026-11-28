#!/usr/bin/env npx tsx
/**
 * ManKavya Admin Provisioning Script
 * Run: npx tsx scripts/provision-admin.ts
 *
 * Creates the first admin account securely using the Wrangler D1 CLI.
 * Prompts for email and password — does NOT store them in any file.
 */

import { createInterface } from 'readline'
import { exec }            from 'child_process'
import { promisify }       from 'util'
import { randomBytes, pbkdf2 } from 'crypto'

const execAsync = promisify(exec)

const rl = createInterface({ input: process.stdin, output: process.stdout })
const ask = (q: string): Promise<string> => new Promise(res => rl.question(q, res))

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16)
  return new Promise((res, rej) => {
    pbkdf2(password, salt, 100_000, 32, 'sha256', (err, key) => {
      if (err) rej(err)
      res(salt.toString('hex') + ':' + key.toString('hex'))
    })
  })
}

function nano21(): string {
  return randomBytes(16).toString('hex').substring(0, 21)
}

async function main() {
  console.log('\n╔══════════════════════════════════════════╗')
  console.log('║   ManKavya — Admin Account Provisioning  ║')
  console.log('╚══════════════════════════════════════════╝\n')

  const env     = await ask('Target environment [local/remote]: ')
  const email   = await ask('Admin email: ')
  const name    = await ask('Admin full name: ')
  const pwd     = await ask('Admin password (min 12 chars): ')
  const confirm = await ask('Confirm password: ')

  if (pwd !== confirm)      { console.error('Passwords do not match.'); process.exit(1) }
  if (pwd.length < 12)      { console.error('Password too short.');      process.exit(1) }
  if (!email.includes('@')) { console.error('Invalid email.');           process.exit(1) }

  rl.close()

  const id   = 'admin-' + nano21()
  const hash = await hashPassword(pwd)
  const now  = new Date().toISOString()

  const sql = `
    INSERT OR REPLACE INTO users (
      id, email, username, password_hash, full_name, pen_name, role,
      is_verified, is_active, membership_status,
      consent_terms, consent_privacy, consent_copyright,
      consent_version, consent_date, created_at, updated_at
    ) VALUES (
      '${id}',
      '${email}',
      'mankavya_admin',
      '${hash}',
      '${name}',
      'The Editor',
      'admin',
      1, 1, 'active',
      1, 1, 1,
      '1.0',
      '${now}',
      '${now}',
      '${now}'
    );
  `.trim()

  const flag   = env === 'local' ? '--local' : ''
  const cmd    = `wrangler d1 execute mankavya-db ${flag} --command="${sql.replace(/"/g, '\\"')}"`

  console.log('\nProvisioning admin account…')
  try {
    const { stdout } = await execAsync(cmd)
    console.log('✓ Admin account created successfully.')
    console.log(`  ID:    ${id}`)
    console.log(`  Email: ${email}`)
    console.log(`  Role:  admin`)
    console.log('\n⚠️  Store this ID somewhere safe. Never share the password.')
  } catch (err) {
    console.error('Failed:', err)
    process.exit(1)
  }
}

main().catch(err => { console.error(err); process.exit(1) })
