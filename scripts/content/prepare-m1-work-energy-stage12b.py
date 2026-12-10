"""Prepare Chapter 8 against the existing Energy, work and power identities."""
from collections import Counter, defaultdict
from pathlib import Path
from zipfile import ZipFile
import json
import re

from m1_stage12b_source import (CONTENT, ROOT, convert, field, image_markup, load_sources, normal_stem, paragraphs,
                               question_asset, select_representatives, sha, split_package_solution, statement, study_module)

ORIGIN = "Original Maths4U Arena practice; not an official Cambridge question."


def read(path):
    return json.loads(path.read_bytes())


def write(name, value):
    (CONTENT / name).write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def revision(archive):
    text = archive.read("chapter8/revision_sheet.md").decode("utf-8").split("---", 2)[-1]
    formulae, workflow, pitfalls = re.split(r"^# [^\n]+", text, flags=re.M)[1:]
    steps = [re.sub(r"^\d+\. ", "", line) for line in workflow.strip().splitlines()]
    mistakes = [line.removeprefix("- ") for line in pitfalls.strip().splitlines()]
    return {"body": paragraphs("\n\n".join(formulae.strip().splitlines())) +
            "<ol>" + "".join("<li>" + paragraphs(step) + "</li>" for step in steps) + "</ol>",
            "checks": "<ul>" + "".join("<li>" + paragraphs(line) + "</li>" for line in mistakes) + "</ul>",
            "examTip": paragraphs("In an energy-method question, write the energy equation for the actual motion before substituting.")}


def main():
    manifest = read(ROOT / "docs/arena-content-import-manifest.json")
    batch = next(b for b in manifest["sourceBatches"] if b["stage"] == "12B" and b["order"] == 7)
    source = Path(manifest["sourceRoot"]) / batch["path"]
    assert sha(source.read_bytes()) == batch["sha256"]
    base = read(CONTENT / "energy-work-power-v1.json")
    routes = {lesson["id"]: lesson["key"] for lesson in base["lessons"] if lesson["id"] in batch["matchedTargetLessonIds"]}
    assert len(base["questions"]) == 55 and base["version"] == "1.0.1" and len(routes) == 3
    seen = {normal_stem(q["prompt_html"]) for q in base["questions"]}
    seen_ids = {q["id"] for q in base["questions"]}
    edition = {"version": "1.1.0", "preserveAllQuestions": True, "retiredQuestions": [], "practicePool": True,
               "questions": [], "assets": []}
    study = defaultdict(lambda: {"sections": [], "examples": [], "extraPractice": []})
    with ZipFile(source) as archive:
        load_sources(archive, batch)
        modules, bank, examples = (json.loads(archive.read(f"chapter8/{name}.json"))
                                   for name in ("lessons", "question_bank", "worked_examples"))
        assert (len(modules), len(bank), len(examples)) == (7, 140, 36)
        assert all(q["origin"] == ORIGIN and sum(p["marks"] for p in q["parts"]) == q["marks"] for q in bank + examples)
        by_id = {q["id"]: q for q in bank + examples}
        assert len(by_id) == 176 and set(routes) == {mod["target_topic_id"] for mod in modules}
        for variant in ("A", "B"):
            paper = json.loads(archive.read(f"chapter8/chapter_tests/test_{variant}.json"))
            assert sum(q["marks"] for q in paper) == 30
        for q in bank:
            if q["type"] != "diagnostic":
                continue
            [part] = q["parts"]
            study[q["topic"]]["extraPractice"].append({
                "kind": "check", "id": q["id"], "title": "Prerequisite check", "prompt": statement(q),
                "fields": [field(part)], "hint": paragraphs(part["hint"]), "solution": paragraphs(part["solution"])})
        for module in modules:
            topic = module["target_topic_id"]
            assert not module["optional"] and all(by_id[uid]["topic"] == topic for uid in module["practice_ids"])
            example = next(by_id[uid] for uid in module["worked_example_ids"] if by_id[uid].get("solution_illustration"))
            example = {**example, "parts": [*example["parts"][:-1],
                        {**example["parts"][-1], "solution_svg": split_package_solution(example["solution_illustration"])}]}
            check_ids = module["your_turn_ids"][:1]
            kind = "momentumLab" if module["interactive_id"] == "collision" else "workEnergyLab"
            lab = {"kind": kind, "id": module["module_id"] + "-explorer", "lab": module["interactive_id"]}
            study_module(archive, {**module, "illustrations": []}, example, [by_id[uid] for uid in check_ids], study[topic],
                         asset_folder="stage12b-work-energy", labs=[lab], solution_caption="Diagram for the worked example")
            study[topic]["revision"] = revision(archive)
            for q in select_representatives(module, by_id, check_ids, seen):
                uid = q["id"]
                assert q["topic"] == topic and uid not in seen_ids and uid.startswith("arena9709m1-ch08-")
                seen_ids.add(uid)
                converted = convert(q, routes[topic], "Work and Energy")
                converted["title"] = converted["title"].replace("_", " ")
                edition["questions"].append(converted)
                if not q.get("solution_illustration"):
                    continue
                caption = "Work and energy diagram for the worked solution"
                asset = question_asset(archive, split_package_solution(q["solution_illustration"]), uid,
                                       "work-energy-stage12b-assets", "SOLUTION", caption)
                converted["solution_html"] += image_markup("/api/files/" + asset["file_id"], caption, asset["width"], asset["height"])
                edition["assets"].append(asset)
    assert set(study) == set(routes) and sum(len(t["extraPractice"]) for t in study.values()) == 12
    write("energy-work-power-stage12b-work-energy.json", edition)
    write("work-energy-stage12b-study.json", dict(sorted(study.items())))
    print(Counter((q["lesson"], q["fields"][0]["type"] if q["fields"] else "written") for q in edition["questions"]),
          "protected figures", len(edition["assets"]))


if __name__ == "__main__":
    main()
