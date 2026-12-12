"""Read the 14 local Additional Maths packages and reconcile their identities.

Run from the repository root. No extraction, network calls or database writes.
The ignored report contains IDs, routing suggestions, and hashes, never keys.
"""
from collections import Counter, defaultdict
import csv
from hashlib import sha256
from html import unescape
import json
from pathlib import Path
import re
import subprocess
import sys
from zipfile import ZipFile

root = Path(__file__).resolve().parents[2]
base = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(r"D:\new_books\my books\addmaths")
output = root / ".local/arena-night/0606-review.csv"
subprocess.run(["git", "check-ignore", "-q", str(output)], cwd=root, check=True)
output.parent.mkdir(exist_ok=True, parents=True)
source = """
const {contentPackages}=require('./src/lib/content-package-content');
process.stdout.write(JSON.stringify(contentPackages.filter(p=>p.key.startsWith('0606-')).map(p=>[
 p.key,p.version,p.lessons.map(l=>l.id),p.questions.map(q=>[q.id,q.prompt_html])
])));
"""
active = json.loads(subprocess.check_output(["node", "--import", "tsx", "-e", source], cwd=root))
reviewed = (root / "docs/arena-0862-0606-9231-run-progress.md").read_text(encoding="utf8")
pending = (root / "docs/ARENA-NIGHT-COURSES-RU.md").read_text(encoding="utf8")
legacy = {}
fingerprints = defaultdict(set)
routes = {}
rows = []


def signature(value):
    # Never strip signs, powers, subscripts or parameters when identifying candidates.
    raw = unescape(re.sub(r"</?(?:p|li|ol|ul|div|span|strong|em|br)\b[^>]*>", " ", value))
    raw = re.sub(r"\\[()[\]]|\$", "", raw).replace("−", "-")
    return sha256(" ".join(raw.split()).encode()).hexdigest()


for key, version, lessons, questions in active:
    routes[key] = lessons
    for uid, prompt in questions:
        legacy[uid] = (key, version)
        fingerprints[signature(prompt)].add(uid)

archives = []
for n in range(2, 12):
    archive, = base.glob(f"0606_Chapter{n:02d}_*_Codex.zip")
    archives.append((archive, "0606-series" if n == 11 else None))
for name in ("Differentiation_1", "Differentiation_2", "Integration", "Kinematics"):
    archives.append((base / ("Arena_0606_" + name + ".zip"), "0606-" + name.lower().replace("_", "-")))

for archive, key in archives:
    checksum = sha256(archive.read_bytes()).hexdigest()
    if checksum not in (pending if key else reviewed):
        raise ValueError("Unreviewed archive checksum: " + archive.name)
    with ZipFile(archive) as z:
        def read(name):
            paths = [k for k in z.namelist() if k.rsplit("/", 1)[-1] == name + ".json"]
            if not paths:
                return None
            path, = paths
            if z.getinfo(path).file_size > 40_000_000:
                raise ValueError(path)
            return json.loads(z.read(path).decode("utf-8-sig"))

        bank = read("questions") or read("question_bank")["questions"]
        groups = {"bank": bank}
        mixed, diagnostic = set(), set()
        if key:
            if key == "0606-series":
                groups["diagnostic"] = read("diagnostic")
                groups.update(read("heldout_tests"))
            else:
                groups.update({k: read("test_" + k)["questions"] for k in ("A", "B")})
                mixed = set(read("mixed_practice")["question_ids"])
                d = read("diagnostic")
                diagnostic = set(d.get("question_ids", [])) or {r["id"] for r in d["questions"]}
                if (mixed | diagnostic) - {r["id"] for r in bank}:
                    raise ValueError("Unresolved reference " + archive.name)
        seen = set()
        printed = Counter()
        for group, records in groups.items():
            for row in records:
                uid = row.get("uid") or row["id"]
                if uid in seen:
                    raise ValueError("Repeated assessment or practice ID: " + uid)
                seen.add(uid)
                sig = signature(row.get("prompt") or row.get("question") or "")
                topic = row.get("topicId", "")
                if key and group == "bank" and key != "0606-series":
                    lesson = int(row["lesson"])
                    if lesson:
                        topic = routes[key][lesson-1]
                if key and group == "bank" and uid not in diagnostic and topic not in routes[key]:
                    raise ValueError("Missing lesson " + uid)
                source_key, source_version = legacy.get(uid, ("", ""))
                if group in ("A", "B"):
                    status = "protected-review"
                elif source_key:
                    status = "known-id"
                elif fingerprints[sig]:
                    status = "check-equivalent"
                else:
                    status = "review-model" if key else "check-historical-selection"
                printed[status] += 1
                rows.append((archive.name,checksum,group,uid,row.get("familyId",""),topic,
                             source_key,source_version,int(uid in diagnostic),int(uid in mixed),sig,
                             "|".join(sorted(fingerprints[sig])),status))
        print(archive.stem[:29], len(seen), dict(printed), "mixed",len(mixed))

with output.open("w", encoding="utf-8", newline="") as stream:
    writer = csv.writer(stream)
    writer.writerow("archive sha group uid family topic activePackage version diagnostic mixed promptHash samePrompt disposition".split())
    writer.writerows(rows)
print(len(rows), "positions,", sum(r[9] for r in rows), "mixed links")
