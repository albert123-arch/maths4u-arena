"""Map the pinned Forces archive to the existing 9709 Mechanics lessons."""
from collections import defaultdict
from pathlib import Path
from zipfile import ZipFile
import json

from m1_stage12b_source import CONTENT, ROOT, convert, load_sources, normal_stem, sha, solution_asset, study_module

TOPICS = {
    "forces-and-equilibrium": {"force_models", "resolving_forces", "smooth_equilibrium"},
    "newtons-laws": {"resultant", "vertical", "incline"},
}
ORIGIN = "Original Maths4U Arena material; not a Cambridge examination question."


def main():
    inventory = json.loads((ROOT / "docs/arena-content-import-manifest.json").read_bytes())
    batch = next(b for b in inventory["sourceBatches"] if b["stage"] == "12B" and b["order"] == 2)
    source = Path(inventory["sourceRoot"]) / batch["path"]
    assert sha(source.read_bytes()) == batch["sha256"], "Forces archive changed"
    bases = {key: json.loads((CONTENT / (key + "-v1.json")).read_bytes()) for key in TOPICS}
    editions = {key: {"version": "1.1.0", "preserveAllQuestions": True, "retiredQuestions": [],
                      "practicePool": True, "questions": [], "assets": []} for key in TOPICS}
    route_map = {lesson["id"]: (key, lesson["key"]) for key, base in bases.items()
                 for lesson in base["lessons"] if lesson["key"] in TOPICS[key]}
    study = defaultdict(lambda: {"sections": [], "examples": []})
    seen_stems = {normal_stem(q["prompt_html"]) for base in bases.values() for q in base["questions"]}
    seen_ids = {q["id"] for base in bases.values() for q in base["questions"]}
    with ZipFile(source) as archive:
        load_sources(archive, batch)
        for chapter in (2, 3):
            def read(name):
                return json.loads(archive.read(f"chapter{chapter}/{name}.json"))

            modules, bank, worked = read("lessons"), read("question_bank"), read("worked_examples")
            assert all(q["origin"] == ORIGIN for q in bank + worked)
            by_id = {q["id"]: q for q in bank + worked}
            for module in modules:
                topic = module["target_topic_id"]
                package, lesson = route_map[topic]
                edition = editions[package]
                module["global_module"] = (8 if chapter == 3 else 0) + int(module["module_id"].rsplit("-", 1)[-1])
                first_check = module["your_turn_ids"][0]
                example = by_id[module["worked_example_ids"][0]]
                checks = [by_id[first_check]]
                if module["module_id"] == "arena9709m1-ch03-module-09":
                    checks.append(by_id["arena9709m1-ch03-short-054"])
                study_module(archive, module, example, checks, study[topic], optional=module["global_module"] == 18)
                # Optional Lami practice stays in its own formative section.
                if module["global_module"] == 18:
                    continue
                families = set()
                for kind, limit in (("mcq", 3), ("short", 3), ("exam", 2)):
                    selected = 0
                    for uid in module["practice_ids"]:
                        question = by_id[uid]
                        family = (kind, question["model_family"])
                        if question["type"] != kind or uid == first_check or family in families:
                            continue
                        assert question["topic"] == topic
                        converted = convert(question, lesson)
                        stem = normal_stem(converted["prompt_html"])
                        if stem in seen_stems:
                            continue
                        assert uid not in seen_ids
                        seen_ids.add(uid)
                        seen_stems.add(stem)
                        families.add(family)
                        edition["questions"].append(converted)
                        for part in question["parts"]:
                            if part.get("solution_svg"):
                                asset = solution_asset(archive, part["solution_svg"], uid)
                                edition["assets"].append(asset)
                                converted["solution_html"] += (f'<p><img src="/api/files/{asset["file_id"]}" '
                                                               f'alt="{asset["caption"]}" width="{asset["width"]}" '
                                                               f'height="{asset["height"]}"></p>')
                        selected += 1
                        if selected == limit:
                            break

    assert set(study) == route_map.keys() and sum(len(v["sections"]) for v in study.values()) == 18
    for key, value in editions.items():
        output = CONTENT / (key + "-stage12b-forces.json")
        output.write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(key, len(value["questions"]), "new tasks", len(value["assets"]), "solution figures")
    (CONTENT / "forces-stage12b-study.json").write_text(json.dumps(study, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
