// One-off migration: replaces plain text passwords in the Users table with
// bcrypt hashes. Rows that already contain a bcrypt hash are skipped, so it
// is safe to run more than once.
import bcrypt from 'bcryptjs';
import promisePool from '../src/utils/database.js';

const isBcryptHash = (value) => /^\$2[aby]\$\d{2}\$/.test(value);

const [users] = await promisePool.query('SELECT user_id, password FROM Users');
let updated = 0;
for (const user of users) {
  if (isBcryptHash(user.password)) continue;
  const hash = await bcrypt.hash(user.password, 10);
  await promisePool.execute('UPDATE Users SET password = ? WHERE user_id = ?', [
    hash,
    user.user_id,
  ]);
  updated++;
}
console.log(`Hashed ${updated} password(s), skipped ${users.length - updated}.`);
await promisePool.end();