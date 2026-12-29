"""Local SQLite store for simulation-derived research records."""

from contextlib import closing
import gzip
from hashlib import sha256
import json
import os
from pathlib import Path
import sqlite3
from uuid import uuid4

from .engine import ROOT


def upload_digest(upload):
    upload.file.seek(0)
    checksum = sha256()
    for chunk in iter(lambda: upload.file.read(1024 * 1024), b""):
        checksum.update(chunk)
    upload.file.seek(0)
    return checksum.hexdigest()


def database():
    path = Path(os.environ.get("DMLAB_RESEARCH_DB", ROOT / "build" / "research.sqlite3"))
    path.parent.mkdir(parents=True, exist_ok=True)
    return sqlite3.connect(path)


def save_run(kind, record):
    identifier = uuid4().hex
    with closing(database()) as connection, connection:
        connection.execute("""CREATE TABLE IF NOT EXISTS verified_runs
                           (id TEXT PRIMARY KEY, kind TEXT NOT NULL, payload BLOB NOT NULL,
                            created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)""")
        payload = gzip.compress(json.dumps(record, allow_nan=False).encode("utf-8"))
        connection.execute("INSERT INTO verified_runs (id, kind, payload) VALUES (?, ?, ?)",
                           (identifier, kind, payload))
    return identifier


def read_run(identifier):
    with closing(database()) as connection, connection:
        if not connection.execute("SELECT 1 FROM sqlite_master WHERE name='verified_runs'").fetchone():
            return None
        record = connection.execute("SELECT payload FROM verified_runs WHERE id=?", (identifier,)).fetchone()
    return None if record is None else json.loads(gzip.decompress(record[0]))
