"""Map the pinned Connected Particles package to four existing lesson IDs."""
from collections import Counter, defaultdict
from pathlib import Path
from zipfile import ZipFile
import json

from m1_stage12b_source import (CONTENT, ROOT, convert, field, image_markup, load_sources,
                               normal_stem, ordered, paragraphs, question_asset, sha, solution_asset,
                               statement, study_module)

ORIGIN = "Original Maths4U Arena practice; not an official Cambridge question."
TOPICS = {"forces-and-equilibrium": {"force_models"}, "newtons-laws": {"connections", "pulleys", "vertical"}}
VERSION = "1.3.0"
ORDER = {"mcq": 0, "short": 1, "exam": 2, "proof": 3, "advanced": 4}


def read(path):
    return json.loads(path.read_bytes())


def write(path, value):
    path.write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def select_questions(module, by_id, formative_id, seen_stems):
    if module["optional"]:
        return
    items = [by_id[uid] for uid in module["practice_ids"] if uid != formative_id and uid in by_id]
    families = set()
    counts = Counter()
    for q in sorted(items, key=lambda q: (ORDER.get(q["type"], 5), not (q.get("diagram_svg") or any(p.get("solution_svg") for p in q["parts"])))):
        kind = q["type"]
        if q["optional"] or kind not in ORDER or counts[kind] >= {"mcq": 2, "short": 4}.get(kind, 100):
            continue
        family = (kind if kind in {"mcq", "short"} else "written", q["id"] if kind == "mcq" else q["model_family"])
        stem = normal_stem(statement(q))
        if family in families or stem in seen_stems:
            continue
        families.add(family)
        seen_stems.add(stem)
        counts[kind] += 1
        yield q


def diagnostic(question):
    parts = question["parts"]
    fields = [field(part) for part in parts]
    if len(fields) > 1:
        for index, item in enumerate(fields):
            label = chr(97 + index)
            item.update(key="part-" + label, label=f"Part ({label}) · {item['label']}")
    return {"kind": "check", "id": question["id"], "title": "Prerequisite check", "prompt": statement(question),
            "fields": fields, "hint": ordered(parts, "hint") if len(parts) > 1 else paragraphs(parts[0]["hint"]),
            "solution": ordered(parts, "solution") if len(parts) > 1 else paragraphs(parts[0]["solution"])}


def main():
    inventory = read(ROOT / "docs/arena-content-import-manifest.json")
    batch = next(b for b in inventory["sourceBatches"] if b["stage"] == "12B" and b["order"] == 4)
    source = Path(inventory["sourceRoot"]) / batch["path"]
    assert sha(source.read_bytes()) == batch["sha256"], "Connected Particles archive changed"
    bases = {key: read(CONTENT / f"{key}-v1.json") for key in TOPICS}
    editions = {key: {"version": VERSION, "preserveAllQuestions": True, "retiredQuestions": [],
                      "practicePool": True, "questions": [], "assets": []} for key in TOPICS}
    route_map = {lesson["id"]: (key, lesson["key"]) for key, base in bases.items()
                 for lesson in base["lessons"] if lesson["key"] in TOPICS[key]}
    installed = [q for key in TOPICS for release in ("v1", "stage12b-forces", "stage12b-friction")
                 for q in read(CONTENT / f"{key}-{release}.json")["questions"]]
    seen_stems = {normal_stem(q["prompt_html"]) for q in installed}
    seen_ids = {q["id"] for q in installed}
    study = defaultdict(lambda: {"sections": [], "examples": [], "extraPractice": []})
    with ZipFile(source) as archive:
        load_sources(archive, batch)
        modules, bank, worked = (json.loads(archive.read(name + ".json"))
                                 for name in ("lessons", "question_bank", "worked_examples"))
        assert len(modules) == 12 and len(bank) == 220 and len(worked) == 60
        assert all(q["origin"] == ORIGIN for q in bank + worked)
        by_id = {q["id"]: q for q in bank + worked}
        assert len(by_id) == 280
        assert all(uid in by_id for m in modules for k in ("practice_ids", "your_turn_ids", "worked_example_ids") for uid in m[k])
        for q in bank:
            if q["type"] == "diagnostic":
                study[q["topic"]]["extraPractice"].append(diagnostic(q))

        for module in modules:
            topic = module["target_topic_id"]
            package, lesson = route_map[topic]
            edition = editions[package]
            check_id = module["your_turn_ids"][0]
            # Prefer a worked example with an illustration where the source has one.
            examples = [by_id[uid] for uid in module["worked_example_ids"]]
            example = next((item for item in examples if item.get("diagram_svg")), examples[0])
            lab = {"kind": "connectedLab", "id": module["module_id"] + "-explorer", "lab": module["interactive_id"]}
            study_module(archive, module, example, [by_id[check_id]], study[topic],
                         asset_folder="stage12b-connected", optional=module["optional"], labs=[lab])
            for question in select_questions(module, by_id, check_id, seen_stems):
                uid = question["id"]
                assert question["topic"] == topic and uid not in seen_ids and uid.startswith("arena9709m1-ch05-")
                seen_ids.add(uid)
                converted = convert(question, lesson, "Connected Particles")
                if converted["collection"] != "exam":
                    converted["title"] = converted["title"].replace("_", " ")
                edition["questions"].append(converted)
                assets = []
                if question.get("diagram_svg"):
                    assets.append(question_asset(archive, question["diagram_svg"], uid, "connected-assets",
                                                 "STATEMENT", "Diagram for the question"))
                assets.extend(solution_asset(archive, part["solution_svg"], uid, "connected-assets")
                              for part in question["parts"] if part.get("solution_svg"))
                for asset in assets:
                    edition["assets"].append(asset)
                    key = "prompt_html" if asset["role"] == "STATEMENT" else "solution_html"
                    converted[key] += image_markup("/api/files/" + asset["file_id"], asset["caption"], asset["width"], asset["height"])

    assert set(study) == route_map.keys() and sum(len(v["sections"]) for v in study.values()) == 12
    assert sum(len(v["extraPractice"]) for v in study.values()) == 18
    for key, value in editions.items():
        write(CONTENT / f"{key}-stage12b-connected.json", value)
        print(key, Counter(q["fields"][0]["type"] if q["fields"] else "written" for q in value["questions"]),
              "figures", Counter(a["role"] for a in value["assets"]))
    write(CONTENT / "connected-stage12b-study.json", study)


if __name__ == "__main__":
    main()
