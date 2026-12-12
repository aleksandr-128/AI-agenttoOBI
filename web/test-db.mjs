import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';

// Run the same queries as the hosted Worker against a disposable SQLite database.
export function testDatabase() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('./drizzle/0000_events.sql', import.meta.url), 'utf8'));
  return {
    prepare(sql) {
      const stmt = db.prepare(sql);
      let params = [];
      return {
        bind(...args) { params = args; return this; },
        first() { return stmt.get(...params); },
        all() { return {results:stmt.all(...params)}; },
        run() { return {meta:stmt.run(...params)}; }
      };
    }
  };
}
