"""Map the pinned Friction archive to three existing Arena lesson IDs."""
from collections import Counter, defaultdict
from pathlib import Path
from zipfile import ZipFile
import json

from m1_stage12b_source import CONTENT, ROOT, convert, field, load_sources, normal_stem, paragraphs, sha, solution_asset, statement, study_module

ORIGIN = "Original Maths4U Arena practice; not an official Cambridge question."
TOPICS = {"forces-and-equilibrium": {"rough_equilibrium", "equilibrium_ranges"}, "newtons-laws": {"incline"}}
VERSION = "1.2.0"


def read(path):
    return json.loads(path.read_bytes())


def write(path, value):
    path.write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def select_questions(module, by_id, first_check, seen_stems):
    if module["optional"]:
        return
    families = set()
    choices = 0
    for uid in module["practice_ids"]:
        question = by_id[uid]
        kind = question["type"]
        if kind == "diagnostic" or uid == first_check or question["model_family"].startswith("optional"):
            continue
        if kind == "mcq" and choices == 3:
            continue
        # Conceptual prompts use one broad source family. Exact stem checks
        # distinguish them. Numeric and written variants keep one per model.
        family = (kind, uid if kind == "mcq" else question["model_family"])
        stem = normal_stem(statement(question))
        if family in families or stem in seen_stems:
            continue
        families.add(family)
        seen_stems.add(stem)
        choices += kind == "mcq"
        yield question


def main():
    inventory = read(ROOT / "docs/arena-content-import-manifest.json")
    batch = next(b for b in inventory["sourceBatches"] if b["stage"] == "12B" and b["order"] == 3)
    source = Path(inventory["sourceRoot"]) / batch["path"]
    assert sha(source.read_bytes()) == batch["sha256"], "Friction archive changed"
    bases = {key: read(CONTENT / f"{key}-v1.json") for key in TOPICS}
    previous = {key: read(CONTENT / f"{key}-stage12b-forces.json") for key in TOPICS}
    editions = {key: {"version": VERSION, "preserveAllQuestions": True, "retiredQuestions": [],
                      "practicePool": True, "questions": [], "assets": []} for key in TOPICS}
    route_map = {lesson["id"]: (key, lesson["key"]) for key, base in bases.items()
                 for lesson in base["lessons"] if lesson["key"] in TOPICS[key]}
    installed = [q for package in [*bases.values(), *previous.values()] for q in package["questions"]]
    seen_stems = {normal_stem(q["prompt_html"]) for q in installed}
    seen_ids = {q["id"] for q in installed}
    study = defaultdict(lambda: {"sections": [], "examples": [], "extraPractice": []})
    with ZipFile(source) as archive:
        load_sources(archive, batch)
        modules, bank, worked = (json.loads(archive.read(name + ".json"))
                                 for name in ("lessons", "question_bank", "worked_examples"))
        assert len(modules) == 10 and len(bank) == 180 and len(worked) == 50
        assert all(q["origin"] == ORIGIN for q in bank + worked)
        by_id = {q["id"]: q for q in bank + worked}
        assert len(by_id) == 230
        for question in bank:
            if question["type"] != "diagnostic":
                continue
            [part] = question["parts"]
            study[question["topic"]]["extraPractice"].append({"kind": "check", "id": question["id"],
                "title": "Prerequisite check", "prompt": statement(question), "fields": [field(part)],
                "hint": paragraphs(part["hint"]), "solution": paragraphs(part["solution"])})

        for module in modules:
            topic = module["target_topic_id"]
            package, lesson = route_map[topic]
            edition = editions[package]
            section_id = module["module_id"]
            first_check = module["your_turn_ids"][0]
            example = by_id[module["worked_example_ids"][0]]
            labs = [{"kind": "frictionLab", "id": section_id + "-explorer", "lab": module["interactive_id"]}]
            if module["interactive_id"] == "return":
                labs.append({"kind": "frictionLab", "id": section_id + "-surface-explorer", "lab": "multi"})
            study_module(archive, module, example, [by_id[first_check]], study[topic],
                         asset_folder="stage12b-friction", optional=module["optional"], labs=labs)
            for question in select_questions(module, by_id, first_check, seen_stems):
                uid = question["id"]
                assert question["topic"] == topic and uid not in seen_ids and uid.startswith("arena9709m1-ch04-")
                seen_ids.add(uid)
                converted = convert(question, lesson, "Friction")
                edition["questions"].append(converted)
                for part in question["parts"]:
                    if part.get("solution_svg"):
                        asset = solution_asset(archive, part["solution_svg"], uid, "friction-assets")
                        edition["assets"].append(asset)
                        converted["solution_html"] += (f'<p><img src="/api/files/{asset["file_id"]}" '
                                                       f'alt="{asset["caption"]}" width="{asset["width"]}" '
                                                       f'height="{asset["height"]}"></p>')

    assert set(study) == route_map.keys() and sum(len(v["sections"]) for v in study.values()) == 10
    assert sum(len(v["extraPractice"]) for v in study.values()) == 12
    for key, value in editions.items():
        write(CONTENT / f"{key}-stage12b-friction.json", value)
        print(key, Counter(q["fields"][0]["type"] if q["fields"] else "written" for q in value["questions"]),
              len(value["assets"]), "solution figures")
    write(CONTENT / "friction-stage12b-study.json", study)


if __name__ == "__main__":
    main()
