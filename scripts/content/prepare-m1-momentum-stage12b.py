"""Prepare the pinned Momentum chapter against the existing Arena lesson identities."""
from collections import Counter, defaultdict
from pathlib import Path, PurePosixPath
from zipfile import ZipFile
import json
import re

from m1_stage12b_source import (CONTENT, ROOT, convert, field, fields_for_part, image_markup, load_sources,
                               normal_stem, paragraphs, question_asset, sha, statement, study_module)

ORIGIN = "Original Maths4U Arena practice; not an official Cambridge question."
FOLDER = "stage12b-momentum"
ORDER = {"mcq": 0, "short": 1, "exam": 2, "proof": 3, "advanced": 4}


def read(path):
    return json.loads(path.read_bytes())


def write(name, value):
    (CONTENT / name).write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def source_diagram(path):
    assert re.fullmatch(r"\.\./shared/svg/[-a-zA-Z0-9_]+_solution\.svg", path), path
    return PurePosixPath(path).relative_to("..").as_posix()


def momentum_field(part):
    contract = part["accepted_answer_formats"]
    if contract["type"] == "mcq":
        return field({**part, "accepted_answer_formats": {
            "type": "mcq", "option_id": contract["correct_option_id"], "text": contract["accepted_text"]}})
    if contract["type"] == "tuple":
        assert contract["ordered"] and len(contract["items"]) == 2
        values = []
        for label, item in zip(("A", "B"), contract["items"]):
            slot = field({"accepted_answer_formats": {**item, "rounding": "exact_or_rounds_to_3sf"}})
            slot.update(key="particle-" + label.lower(), label=f"Particle {label} (m/s)")
            values.append(slot)
        return values
    return field(part)


def select(module, by_id, formative, seen):
    items = [by_id[uid] for uid in module["practice_ids"] if uid not in formative and by_id[uid]["type"] in ORDER]
    families = set()
    for q in sorted(items, key=lambda q: (ORDER[q["type"]], not q.get("solution_illustration"))):
        kind = q["type"]
        family = (kind if kind in {"mcq", "short"} else "written", q["id"] if kind == "mcq" else q["model_family"])
        stem = normal_stem(statement(q))
        if q["optional"] or family in families or stem in seen:
            continue
        families.add(family)
        seen.add(stem)
        yield q


def diagnostic(question):
    [part] = question["parts"]
    return {"kind": "check", "id": question["id"], "title": "Prerequisite check", "prompt": statement(question),
            "fields": fields_for_part(momentum_field, part), "hint": paragraphs(part["hint"]), "solution": paragraphs(part["solution"])}


def revision(archive):
    source = archive.read("chapter7/revision_sheet.md").decode("utf-8").split("---", 2)[-1]
    formulae, exam, errors = re.split(r"^# [^\n]+", source, flags=re.M)[1:]
    steps = [re.sub(r"^\d+\. ", "", line) for line in exam.strip().splitlines()]
    pitfalls = [line.removeprefix("- ") for line in errors.strip().splitlines()]
    return {"body": paragraphs("\n\n".join(formulae.strip().splitlines())) +
            "<ol>" + "".join("<li>" + paragraphs(step) + "</li>" for step in steps) + "</ol>",
            "checks": "<ul>" + "".join("<li>" + paragraphs(line) + "</li>" for line in pitfalls[:4]) + "</ul>",
            "examTip": paragraphs(pitfalls[-1])}


def main():
    manifest = read(ROOT / "docs/arena-content-import-manifest.json")
    batch = next(b for b in manifest["sourceBatches"] if b["stage"] == "12B" and b["order"] == 6)
    source = Path(manifest["sourceRoot"]) / batch["path"]
    assert sha(source.read_bytes()) == batch["sha256"]
    base = read(CONTENT / "momentum-v1.json")
    routes = {lesson["id"]: lesson["key"] for lesson in base["lessons"]}
    assert len(base["questions"]) == 55 and base["version"] == "1.0.1"
    seen = {normal_stem(q["prompt_html"]) for q in base["questions"]}
    seen_ids = {q["id"] for q in base["questions"]}
    edition = {"version": "1.1.0", "preserveAllQuestions": True, "retiredQuestions": [], "practicePool": True,
               "questions": [], "assets": []}
    study = defaultdict(lambda: {"sections": [], "examples": [], "extraPractice": []})
    with ZipFile(source) as archive:
        load_sources(archive, batch)
        lessons, bank, examples = (json.loads(archive.read(f"chapter7/{name}.json"))
                                  for name in ("lessons", "question_bank", "worked_examples"))
        assert (len(lessons), len(bank), len(examples)) == (9, 180, 44)
        assert all(q["origin"] == ORIGIN for q in bank + examples)
        by_id = {q["id"]: q for q in bank + examples}
        assert len(by_id) == 224 and sorted(routes) == sorted(batch["matchedTargetLessonIds"])
        assert all(sum(p["marks"] for p in q["parts"]) == q["marks"] for q in bank + examples)
        for variant in ("A", "B"):
            questions = json.loads(archive.read(f"chapter7/chapter_tests/test_{variant}.json"))
            assert sum(q["marks"] for q in questions) == 30
        for q in bank:
            if q["type"] == "diagnostic":
                study[q["topic"]]["extraPractice"].append(diagnostic(q))
        for module in lessons:
            topic = module["target_topic_id"]
            assert not module["optional"] and all(by_id[uid]["topic"] == topic for uid in module["practice_ids"])
            candidates = [by_id[uid] for uid in module["worked_example_ids"]]
            example = next(q for q in candidates if q.get("solution_illustration"))
            example = {**example, "parts": [*example["parts"][:-1],
                        {**example["parts"][-1], "solution_svg": source_diagram(example["solution_illustration"])}]}
            checks = module["your_turn_ids"][:1]
            lab = {"kind": "momentumLab", "id": module["module_id"] + "-explorer", "lab": module["interactive_id"]}
            notes, extension = [], []
            for paragraph in module["explanation"].split("\n\n"):
                if paragraph.startswith("**Optional challenge.**"):
                    extension.append(paragraph.removeprefix("**Optional challenge.** "))
                elif paragraph.startswith("A perfectly elastic direct impact is the optional case"):
                    optional, core = paragraph.split(" A collision with sticking", 1)
                    extension.append(optional)
                    notes.append("A collision with sticking" + core)
                else:
                    notes.append(paragraph)
            study_module(archive, {**module, "explanation": "\n\n".join(notes), "illustrations": []},
                         example, [by_id[uid] for uid in checks], study[topic],
                         asset_folder=FOLDER, labs=[lab], answer_field=momentum_field,
                         solution_caption="Diagram for the worked example")
            if extension:
                study[topic]["sections"][-1]["blocks"].append({
                    "kind": "further", "title": "Optional application", "html": paragraphs("\n\n".join(extension))})
            study[topic]["revision"] = revision(archive)
            for q in select(module, by_id, checks, seen):
                uid = q["id"]
                assert q["topic"] == topic and uid not in seen_ids and uid.startswith("arena9709m1-ch07-")
                seen_ids.add(uid)
                item = convert(q, routes[topic], "Momentum", answer_field=momentum_field)
                item["title"] = item["title"].replace("_", " ")
                edition["questions"].append(item)
                if q.get("solution_illustration"):
                    caption = "Momentum diagram for the worked solution"
                    asset = question_asset(archive, source_diagram(q["solution_illustration"]), uid,
                                           "momentum-stage12b-assets", "SOLUTION", caption)
                    item["solution_html"] += image_markup("/api/files/" + asset["file_id"], caption, asset["width"], asset["height"])
                    edition["assets"].append(asset)
    assert set(study) == set(routes) and sum(len(v["extraPractice"]) for v in study.values()) == 12
    write("momentum-stage12b.json", edition)
    write("momentum-stage12b-study.json", dict(sorted(study.items())))
    print(Counter((q["lesson"], q["fields"][0]["type"] if q["fields"] else "written") for q in edition["questions"]),
          "protected figures", len(edition["assets"]))


if __name__ == "__main__":
    main()
