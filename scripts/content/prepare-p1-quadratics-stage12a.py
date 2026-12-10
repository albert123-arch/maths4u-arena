"""Convert the selected, reviewed items in the pinned Quadratics source archive."""
import hashlib
import html
import json
import re
from pathlib import Path
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[2]
MANIFEST = ROOT / "docs/arena-content-import-manifest.json"
OUTPUT = ROOT / "content/original/9709-p1/quadratics-stage12a.json"
VERSION = "1.1.0"
DIFFICULTY = {"Foundation": 1, "Core": 2, "Exam Standard": 3, "Advanced": 4}
SHORT_FIELDS = {
    "s-003": {"label": "Positive root", "type": "approximate", "expected": "1.09",
              "absolute_tolerance": 0.005, "minimum": 0, "significant_figures": 3},
    "s-007": {"label": "All roots", "type": "set", "expected": "{-3/2,2}"},
    "s-016": {"label": "Range", "type": "set", "expected": "(-inf,6)"},
    "s-020": {"label": "Allowed values of k", "type": "set", "expected": "(-1/3,0) U (0,inf)"},
    "s-025": {"label": "Solution set", "type": "set", "expected": "(-inf,-3) U (-3,inf)"},
    "s-026": {"label": "Exact solution set", "type": "set", "expected": "[3-sqrt(7),3+sqrt(7)]"},
    "s-029": {"label": "Both ordered pairs (x, y)", "type": "pairs", "expected": "(2,5);(5,2)"},
}
WRITTEN = {"e-002", "e-005", "e-011", "e-016", "e-018"}
# Already present as the same sign/equality model at different vertex coordinates.
HELD_CHOICE = {"c-020"}


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def markup(text):
    escaped = html.escape(text.strip(), quote=False)
    return re.sub(r"(?<!\\)\$([^$]+)\$", lambda match: r"\(" + match[1] + r"\)", escaped)


def paragraph(text):
    return "<p>" + markup(text) + "</p>"


def sequence(parts, field):
    if len(parts) == 1:
        return paragraph(parts[0][field])
    return '<ol class="parts" type="a">' + "".join(
        "<li>" + paragraph(part[field]) + "</li>" for part in parts
    ) + "</ol>"


def convert(item, lesson_keys):
    suffix = item["id"].removeprefix("9709-p1-qdr-")
    parts = item["parts"]
    written = suffix in WRITTEN
    title = item["skill_tags"][0].replace("_", " ").replace("-", " ").capitalize()
    if written:
        fields = []
        marks = item["marks"]
        criteria = [
            {"label": part["id"], "marking_criteria": [
                {"code": mark["type"] + str(mark["marks"]), "marks": mark["marks"],
                 "description_html": paragraph(mark["criterion"])}
                for mark in part["mark_scheme"]
            ]} for part in parts
        ]
    else:
        assert len(parts) == 1 and item["practice_points"] == 1
        field = ({"label": "Answer", "type": "choice", "expected": parts[0]["answer"]["canonical"],
                  "options": {option["id"]: markup(option["text"]) for option in item["options"]}}
                 if item["category"] == "mcq" else SHORT_FIELDS[suffix])
        fields = [{"key": "answer", **field}]
        marks = item["practice_points"]
        criteria = [{"label": "a", "marking_criteria": [
            {"code": "B1", "marks": marks, "description_html": "<p>Give the complete correct answer.</p>"}
        ]}]
    context = paragraph(item["context"]) if item["context"].strip() else ""
    solution = sequence(parts, "solution")
    return {
        "id": item["id"], "family_uid": item["id"], "lesson": lesson_keys[item["topic_id"]],
        "title": title, "collection": "exam" if written else "short",
        "prompt_html": context + sequence(parts, "question"),
        "answer_html": solution, "solution_html": solution, "hint_html": sequence(parts, "hint"),
        "marks": marks, "difficulty": DIFFICULTY[item["difficulty"]], "fields": fields, "parts": criteria,
        "verification": "Pinned Quadratics authoring package; Stage 12A review.",
    }


def main():
    inventory = json.loads(MANIFEST.read_text(encoding="utf-8"))
    batch = next(item for item in inventory["sourceBatches"] if item["stage"] == "12A" and item["order"] == 1)
    archive = Path(inventory["sourceRoot"]) / batch["path"]
    assert sha256(archive.read_bytes()) == batch["sha256"], "Quadratics archive changed"
    [bank] = batch["questionBankFiles"]
    with ZipFile(archive) as source:
        bank_bytes = source.read(bank["path"])
    assert sha256(bank_bytes) == bank["sha256"], "Quadratics question bank changed"
    base = json.loads((OUTPUT.parent / "quadratics-v1.json").read_text(encoding="utf-8"))
    lesson_keys = {lesson["id"]: lesson["key"] for lesson in base["lessons"]}
    selected = []
    for item in json.loads(bank_bytes)["questions"]:
        suffix = item["id"].removeprefix("9709-p1-qdr-")
        if (item["category"] == "mcq" and suffix not in HELD_CHOICE) or suffix in SHORT_FIELDS or suffix in WRITTEN:
            selected.append(convert(item, lesson_keys))
    assert len(selected) == 41 and not ({q["id"] for q in selected} & {q["id"] for q in base["questions"]})
    edition = {"version": VERSION, "preserveAllQuestions": True, "retiredQuestions": [],
               "practicePool": True, "questions": selected}
    OUTPUT.write_text(json.dumps(edition, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
