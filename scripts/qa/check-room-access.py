"""Read only the access rows in an Arena UTC export. Never execute SQL or print identifiers."""
import argparse
import csv
from datetime import datetime, timedelta, timezone
import gzip
import hashlib
import json
from pathlib import Path


def records(path):
    table = None
    csv.field_size_limit(4 * 1024 * 1024)
    with gzip.open(path, "rb") as stream:
        for line in stream:
            if line.startswith(b"INSERT INTO "):
                header = line.split(b'\x60')
                table = header[1].decode("utf-8")
                if table not in {"User", "UserRole", "ExamArchiveGrant", "ClassPresentationLibrary"}:
                    table = None
                else:
                    names = [name.decode("utf-8") for name in header[3::2]]
            elif table and line.startswith(b"("):
                row = line.rstrip()
                if row[-2:] not in (b");", b"),"):
                    raise ValueError("Unsupported row format")
                values = next(csv.reader([row[1:-2].decode("utf-8")], quotechar="'", escapechar="\\",
                                         doublequote=True, skipinitialspace=True, strict=True))
                yield table, dict(zip(names, values, strict=True))
                if row.endswith(b";"):
                    table = None


def check(ok, label):
    if not ok:
        raise SystemExit("Review required: " + label)


def utc(value):
    return datetime.fromisoformat(value).replace(tzinfo=timezone.utc)


parser = argparse.ArgumentParser()
parser.add_argument("export", type=Path)
parser.add_argument("--sha256", required=True)
parser.add_argument("--as-of", type=datetime.fromisoformat, required=True)
args = parser.parse_args()
check(args.as_of.tzinfo is not None, "include UTC offset")
with args.export.open("rb") as file:
    check(hashlib.file_digest(file, "sha256").hexdigest() == args.sha256, "export fingerprint")
# Table order varies. Discard every unrelated user on the first pass.
users = [(r["id"], r["status"]) for t, r in records(args.export)
         if t == "User" and r["username"].casefold() == "class301"]
check(len(users) == 1 and users[0][1] == "ACTIVE", "class301 account")
rows = [(t, r) for t, r in records(args.export)
        if t != "User" and (r.get("userId") == users[0][0] or r.get("id") == "classroom")]
check([r["role"] for t, r in rows if t == "UserRole"] == ["STUDENT"], "role")
grant, = [r for t, r in rows if t == "ExamArchiveGrant"]
room, = [r for t, r in rows if t == "ClassPresentationLibrary"]
check(room["roomId"] == users[0][0] != room["ownerId"] and room["roomEnabled"] == "1"
      and room["roomExpiresAt"] == "NULL", "presentation binding")
check(grant["revokedAt"] == "NULL" and utc(grant["startsAt"]) <= args.as_of < utc(grant["expiresAt"]), "grant")
check(json.loads(grant["syllabuses"]) == [], "all-programmes grant")
local_end = utc(grant["expiresAt"]).astimezone(timezone(timedelta(hours=5)))
check(local_end.isoformat() == "2027-09-01T00:00:00+05:00", "exclusive end of 31 August")
print("class301 ACTIVE STUDENT | room enabled, no expiry | all programmes until", local_end.isoformat(), "exclusive")
