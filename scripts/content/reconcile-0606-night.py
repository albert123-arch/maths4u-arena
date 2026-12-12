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
const {contentPackages,contentPackage}=require('./src/lib/content-package-content');
process.stdout.write(JSON.stringify(contentPackages.filter(p=>p.key.startsWith('0606-')).map(p=>
 ['0606-series','0606-kinematics','0606-differentiation-1','0606-differentiation-2','0606-integration'].includes(p.key)
 ? contentPackage(p.key, ['0606-series','0606-kinematics'].includes(p.key)?'1.0.0':'1.0.1') : p).map(p=>[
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
staging = []
manifest = {}
new_ids = set()
forms = {}
fingerprint_groups = defaultdict(set)


def complete_prompt(row):
    text = [row.get("prompt") or row.get("question") or ""]
    text.extend(part["question"] for part in row.get("parts", []))
    text.extend(choice["text"] for choice in row.get("options", []))
    return " ".join(text)


def stage_package(key, checksum, groups, examples, diagnostic, mixed, metadata):
    """Plan identities and protected records separately. Never set a provenance grant."""
    bank_ids = {r.get("uid") or r["id"] for r in groups["bank"]}
    if key == "0606-series":
        families = Counter(r["familyId"] for r in groups["bank"])
        if len(families) != 72 or set(families.values()) != {2}:
            raise ValueError("Series pairs")
        if len(examples) != 16:
            raise ValueError("Series examples")
    elif not (mixed | diagnostic) <= bank_ids:
        raise ValueError("Unmapped references")
    expected = (30, 45) if key in {"0606-kinematics", "0606-differentiation-2"} else (40, 60)
    for letter in ("A", "B"):
        source = groups[letter]
        info = metadata[letter]
        marks = sum(item["marks"] for item in source)
        minutes = info.get("duration_minutes", info.get("time_minutes", info.get("minutes")))
        if marks != info["marks"] or marks != expected[0] or (key != "0606-series" and minutes != expected[1]):
            raise ValueError((key, letter, marks, minutes))
        for item in source:
            rubric = item.get("rubric") or [c for part in item["parts"] for c in part["mark_scheme"]]
            if sum(c["marks"] for c in rubric) != item["marks"]:
                raise ValueError("Invalid marking totals: " + item["id"])
        forms[key + "-" + letter] = dict(count=len(source), marks=marks, minutes=minutes)
    counts = Counter()
    for group, records in {**groups, "worked": examples}.items():
        for row in records:
            uid = row.get("uid") or row["id"]
            if uid in new_ids:
                raise ValueError("Repeated source UID: " + uid)
            new_ids.add(uid)
            protected = group in ("A", "B")
            purpose = "diagnostic" if uid in diagnostic else group
            counts[purpose] += 1
            prompt = complete_prompt(row)
            if not prompt.strip() or not (row.get("solutionSteps") or row.get("solution")):
                raise ValueError("Missing text or solution: " + uid)
            sig = signature(prompt)
            fingerprint_groups[sig].add((purpose, uid))
            if protected:
                topic = ""
            elif key == "0606-series":
                topic = row["topicId"]
            elif row["lesson"]:
                topic = routes[key][int(row["lesson"])-1]
            else:
                topic = routes[key][0]
            if not protected and topic not in routes[key]:
                raise ValueError("Unmapped item: " + uid)
            model = row.get("familyId") or row.get("model") or ",".join(row.get("skill_tags", []))
            role = row.get("diagram_role", "inspect" if row.get("diagram") else "")
            if role:
                counts["diagram-" + role] += 1
            staging.append([key, checksum, uid, purpose, topic, model, int(uid in mixed), role, sig])
    manifest[key] = dict(sha256=checksum, counts=counts, priorVersion=next(p[1] for p in active if p[0]==key),
                         routes=routes[key], source="owner-confirmed-20261213", applied=False)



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
        if key:
            worked = read("worked_examples")
            if isinstance(worked, dict):
                worked = worked.get("examples") or worked["questions"]
            if key == "0606-series":
                metadata = {k: {"marks": v} for k, v in read("MANIFEST")["assessments"].items()}
            else:
                metadata = {k: read("test_" + k) for k in ("A", "B")}
            stage_package(key, checksum, groups, worked, diagnostic, mixed, metadata)
        seen = set()
        printed = Counter()
        for group, records in groups.items():
            for row in records:
                uid = row.get("uid") or row["id"]
                if uid in seen:
                    raise ValueError("Repeated assessment or practice ID: " + uid)
                seen.add(uid)
                sig = signature(complete_prompt(row) if key else row.get("prompt") or row.get("question") or "")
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
# Produce a cross-chapter history without treating an unselected variant as a missing item.
selection = {}
for record in rows:
    archive, _, _, uid, family, _, target, version = record[:8]
    if not family or not archive.startswith("0606_Chapter") or archive.startswith("0606_Chapter11"):
        continue
    entry = selection.setdefault((archive, family), {"ids": [], "published": []})
    entry["ids"].append(uid)
    if target:
        entry["published"].append((uid,target,version))
with output.with_name("0606-previous-families.csv").open("w", encoding="utf-8", newline="") as stream:
    writer = csv.writer(stream)
    writer.writerow(["archive","family","all_source_ids","mapped_ids","targets","decision"])
    for (archive, family), entry in sorted(selection.items()):
        exact = entry["published"]
        decision = "retain published selection" if exact else "no direct UID, retain for model review"
        writer.writerow([archive, family, "|".join(entry["ids"]), "|".join(v[0] for v in exact),
                         "|".join(v[1]+"@"+v[2] for v in exact), decision])
assert len(selection) == 562
assert sum(bool(entry["published"]) for entry in selection.values()) == 442
assert sum(len(entry["published"]) for entry in selection.values()) == 443
assert legacy["M4U-0606-EIG-D10-01"][0] == "0606-logarithms-exponentials"
print(len(rows), "positions,", sum(r[9] for r in rows), "mixed links")

decisions = Counter()
for row in staging:
    uid, purpose, sig = row[2], row[3], row[-1]
    matches = fingerprint_groups[sig]
    if purpose in ("A", "B"):
        decision = "staff-only-review"
    elif any(k in ("A", "B") for k, _ in matches):
        decision = "held-out-overlap"
    elif uid in legacy or fingerprints[sig]:
        decision = "review-active-equivalence"
    elif len(matches) > 1:
        decision = "review-source-overlap"
    else:
        decision = "owner-confirmed-review"
    decisions[decision] += 1
    row.extend([decision, "|".join(sorted(fingerprints[sig] | {v for _, v in matches if v != uid}))])

with output.with_name("0606-staging.csv").open("w", encoding="utf-8", newline="") as stream:
    writer = csv.writer(stream)
    writer.writerow("package archiveSha uid group route model mixed diagramRole fullPromptHash gate overlaps".split())
    writer.writerows(staging)
summary = dict(packages=manifest, assessments=forms, gates=decisions, staged=len(staging))
output.with_name("0606-manifest.json").write_text(json.dumps(summary, sort_keys=True, indent=2), encoding="utf-8")
print("Planned", len(staging), "positions including worked examples.", decisions)
