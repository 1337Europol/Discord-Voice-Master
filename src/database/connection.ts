import { Database } from 'bun:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { migrations } from './migrations';

let connection: Database | undefined;

export function openDatabase(path: string) {
    mkdirSync(dirname(path), { recursive: true });
    const db = new Database(path, { create: true, strict: true });
    db.run('PRAGMA journal_mode = WAL');
    db.run('PRAGMA synchronous = NORMAL');
    db.run('PRAGMA busy_timeout = 5000');

    const { user_version: current } = db.query<{ user_version: number }, []>('PRAGMA user_version').get()!;
    db.transaction(() => {
        for (let version = current; version < migrations.length; version++) db.run(migrations[version]!);
        db.run(`PRAGMA user_version = ${migrations.length}`);
    })();

    connection = db;
    return db;
}

export function database() {
    if (!connection) throw new Error('The database is not open.');
    return connection;
}

export function closeDatabase() {
    if (!connection) return;
    connection.run('PRAGMA optimize');
    connection.run('PRAGMA wal_checkpoint(TRUNCATE)');
    connection.close();
    connection = undefined;
}
