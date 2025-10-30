import { readdir, readFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { Pool } from 'pg';
import { env } from '../src/config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function run() {
  const pool = new Pool({ connectionString: env.databaseUrl });
  try {
    const migrationsDir = path.resolve(__dirname, '..', '..', '..', 'db', 'migrations');
    const files = (await readdir(migrationsDir)).filter((file) => file.endsWith('.sql')).sort();
    for (const file of files) {
      const sql = await readFile(path.join(migrationsDir, file), 'utf8');
      console.log(`\n→ Running migration ${file}`);
      await pool.query(sql);
    }
    console.log('\nMigrations completed successfully');
  } finally {
    await pool.end();
  }
}

run().catch((error) => {
  console.error('Migration failed');
  console.error(error);
  process.exit(1);
});
