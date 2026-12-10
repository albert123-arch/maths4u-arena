"""Prepare the Velocity and Acceleration practice selection from the pinned archive."""
from pathlib import Path
from zipfile import ZipFile
import hashlib
import html
import json
import re

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "content/original/9709-m1/kinematics-stage12b-velocity.json"
PREFIX = "arena9709m1-ch01-"
ORIGIN = "Original Arena material; not a Cambridge examination question."
DIFFICULTY = {"Foundation": 1, "Core": 2, "Exam Standard": 3, "Advanced": 4}
LESSONS = {1: "motion", 2: "motion", 3: "constant", 4: "constant", 5: "motion",
           6: "velocity_graphs", 7: "constant", 8: "piecewise", 9: "piecewise"}
SHORT_LABELS = {
    1: "Speed", 3: "Signed velocity", 5: "Average speed", 6: "Average speed",
    7: "Time at higher speed", 8: "Acceleration", 9: "Initial velocity", 10: "Time at rest",
    11: "Final speed", 12: "Stopping distance", 14: "Acceleration", 15: "Later time",
    16: "Signed displacement", 18: "Time at the origin", 19: "Least position",
    23: "Peak velocity", 24: "Maximum height above ground", 25: "Impact speed",
    28: "Total elapsed time", 29: "Meeting time", 31: "Minimum separation",
}
WRITTEN = {1, 3, 7, 9, 13, 17}


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def markup(text):
    return re.sub(r"(?<!\\)\$([^$]+)\$", lambda m: r"\(" + m[1] + r"\)",
                  html.escape(text.strip(), quote=False))


def paragraph(text):
    return "<p>" + markup(text) + "</p>"


def part_list(parts, key):
    return '<ol class="parts" type="a">' + "".join(
        "<li>" + paragraph(part[key]) + "</li>" for part in parts
    ) + "</ol>"


def criteria(part):
    for mark in part["mark_scheme"]:
        row = {"code": mark["code"], "marks": 1, "description_html": paragraph(mark["criterion"])}
        dependency = mark.get("depends_on")
        follow_through = mark.get("follow_through")
        guidance = ([paragraph("Depends on: " + dependency + ".")] if dependency else [])
        if follow_through:
            guidance.append(paragraph(follow_through))
        if guidance:
            row["guidance_html"] = "".join(guidance)
        yield row


def convert(q, number):
    parts = q["parts"]
    written = q["type"] == "exam"
    fields = []
    if written:
        marks = q["marks"]
        marking = [{"label": chr(97 + i), "marking_criteria": list(criteria(part))}
                   for i, part in enumerate(parts)]
        prompt = paragraph(q["question"]) + part_list(parts, "question")
        answer, solution, hint = (part_list(parts, key) for key in ("correct_answer", "solution", "hint"))
    else:
        assert len(parts) == 1 and parts[0]["question"] == q["question"]
        part = parts[0]
        contract = part["accepted_answer_formats"]
        if q["type"] == "mcq":
            assert contract["type"] == "choice"
            options = dict(zip("ABCD", part["options"], strict=True))
            key = chr(65 + contract["correct_index"])
            assert options[key] == part["correct_answer"]
            fields = [{"key": "answer", "label": "Answer", "type": "choice", "expected": key,
                       "options": {k: markup(value) for k, value in options.items()}}]
        else:
            assert contract["type"] == "numeric" and contract["rounding"] == "exact_or_rounds_to_3sf"
            fields = [{"key": "answer", "label": f"{SHORT_LABELS[number]} ({contract['units']})",
                       "type": "number", "expected": contract["exact"]}]
        marks = 1
        marking = [{"label": "a", "marking_criteria": [
            {"code": "B1", "marks": 1, "description_html": paragraph("Give the correct answer.")}
        ]}]
        prompt, answer, solution, hint = (paragraph(part[key]) for key in
                                            ("question", "correct_answer", "solution", "hint"))
    lesson = LESSONS[q["module"]]
    assert q["topic"] == "orig_9709_m1_kin_" + lesson
    return {
        "id": q["id"], "family_uid": q["id"], "lesson": lesson, "title": q["skill_tags"][0].capitalize(),
        "collection": "exam" if written else "short", "prompt_html": prompt, "answer_html": answer,
        "solution_html": solution, "hint_html": hint, "marks": marks, "parts": marking,
        "difficulty": DIFFICULTY[q["difficulty"]], "fields": fields,
        "verification": "Pinned Velocity and Acceleration source; item origin and Stage 12B checks.",
    }


def normal_stem(text):
    plain = html.unescape(re.sub(r"<[^>]*>", "", text)).lower()
    return re.sub(r"\\(?:left|right|displaystyle|quad)|\\[(),;]|[{}$\s]", "", plain).replace("−", "-").strip(".")


def main():
    manifest = json.loads((ROOT / "docs/arena-content-import-manifest.json").read_bytes())
    batch = next(b for b in manifest["sourceBatches"] if b["stage"] == "12B" and b["order"] == 1)
    path = Path(manifest["sourceRoot"]) / batch["path"]
    assert sha256(path.read_bytes()) == batch["sha256"], "Velocity and Acceleration archive changed"
    [bank] = batch["questionBankFiles"]
    with ZipFile(path) as archive:
        data = archive.read(bank["path"])
    assert sha256(data) == bank["sha256"], "Velocity and Acceleration bank changed"
    source = json.loads(data)
    assert len(source) == 180 and all(q["origin"] == ORIGIN for q in source)
    base = json.loads((OUTPUT.parent / "kinematics-v1.json").read_bytes())
    questions = []
    for item in source:
        number = int(item["id"].rsplit("-", 1)[1])
        kind = item["type"]
        selected = (kind == "mcq" and item["module"] in LESSONS and number not in {14, 21}
                    or kind == "short" and number in SHORT_LABELS
                    or kind == "exam" and number in WRITTEN)
        if selected:
            assert item["id"] == f"{PREFIX}{kind}-{number:03d}"
            questions.append(convert(item, number))
    assert len(questions) == 66
    assert not ({q["id"] for q in questions} & {q["id"] for q in base["questions"]})
    stems = {normal_stem(q["prompt_html"]) for q in questions}
    assert len(stems) == len(questions)
    assert not (stems & {normal_stem(q["prompt_html"]) for q in base["questions"]})
    edition = {"version": "1.1.0", "preserveAllQuestions": True, "retiredQuestions": [],
               "practicePool": True, "questions": questions}
    OUTPUT.write_text(json.dumps(edition, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
