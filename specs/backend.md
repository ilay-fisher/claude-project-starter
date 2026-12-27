# Backend and data defaults

Recommend these when agreeing on the design, unless the task points elsewhere. The user's choice wins.

- SQLite: no server and no account. Postgres or Firebase need a server or an account, so say what is ready on this computer when you offer them.
- In Node 24, `node:sqlite` is built in. On older versions, check first or use `better-sqlite3`.
- Keep all queries in one module. Use parameterized queries only.
- Create tables from a schema file at startup, and add a seed command with sample data.
- Constraints belong in the database: `NOT NULL`, foreign keys (turn them on in SQLite), unique keys. Index the columns you filter by.
- REST: nouns in paths, correct status codes (201, 400, 404, 409), and one error format.
- Validate every input at the edge. Log errors with context, never with secrets.
