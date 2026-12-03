// Monthly totals only: nothing about the visitor is stored.
import { DatabaseSync } from 'node:sqlite';

export function openStore(file) {
  const db = new DatabaseSync(file);
  db.exec('CREATE TABLE IF NOT EXISTS totals (month TEXT, event TEXT, n INTEGER NOT NULL, PRIMARY KEY (month, event))');
  const add = db.prepare('INSERT INTO totals VALUES (?, ?, 1) ON CONFLICT (month, event) DO UPDATE SET n = n + 1');
  const all = db.prepare('SELECT month, event, n FROM totals ORDER BY month, event');
  return { add: (month, event) => add.run(month, event), all: () => all.all(), close: () => db.close() };
}
