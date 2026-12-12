CREATE TABLE workspace_versions (id TEXT PRIMARY KEY, revision INTEGER NOT NULL, created_at TEXT NOT NULL, action TEXT NOT NULL, actor TEXT NOT NULL, parts_count INTEGER NOT NULL);
