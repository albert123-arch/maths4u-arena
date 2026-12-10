"""Convert the reviewed Functions questions from their pinned authoring archive."""
import hashlib
import html
import json
import re
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "content/original/9709-p1/functions-stage12a.json"
LESSONS = {
    "functions-domain-range": "inverse",
    "functions-composition": "composite",
    "functions-inverse": "restricted",
    "functions-inverse-graphs": "graphs",
    "functions-transformations": "transformations",
}
DIFFICULTY = {"Foundation": 1, "Core": 2, "Exam Standard": 3, "Advanced": 4}
HELD_CHOICES = {"mcq-005", "mcq-017", "mcq-019"}
WRITTEN = {"exam-003", "exam-007", "exam-015", "exam-017", "exam-023"}
SHORT = {
    "short-001": [("domain", "Domain", "set", "(-6,inf)")],
    "short-005": [("range", "Range", "set", "(-6,inf)")],
    "short-009": [("domain", "Domain", "set", "[-sqrt(6),sqrt(6)]")],
    "short-010": [
        ("formula", "ff(x) as numerator ; denominator", "ratio", ["x-2", "5-2*x"]),
        ("domain", "Domain", "set", "(-inf,2) U (2,5/2) U (5/2,inf)"),
    ],
    "short-017": [("k", "Greatest value of k", "number", "-4")],
    "short-019": [("x", "Value of x", "number", "10")],
    "short-022": [("point", "Point of intersection (x, y)", "pairs", "(8/3,8/3)")],
    "short-028": [("range", "Range", "set", "[-8,13)")],
    "short-030": [
        ("factor", "Horizontal stretch factor", "number", "1/4"),
        ("vector", "Translation vector (x, y)", "pairs", "(-2,0)"),
    ],
}


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def markup(text):
    return re.sub(r"(?<!\\)\$([^$]+)\$", lambda m: r"\(" + m[1] + r"\)",
                  html.escape(text.strip(), quote=False))


def paragraph(text):
    return "<p>" + markup(text) + "</p>"


def sequence(parts, field):
    if len(parts) == 1:
        return paragraph(parts[0][field])
    return '<ol class="parts" type="a">' + "".join(
        "<li>" + paragraph(part[field]) + "</li>" for part in parts
    ) + "</ol>"


def marking_criteria(part):
    marks = part["mark_scheme"]
    positions = {mark["id"]: i for i, mark in enumerate(marks, start=1)}
    for mark in marks:
        criterion = {"code": mark["type"] + str(mark["marks"]), "marks": mark["marks"],
                     "description_html": paragraph(mark["criterion"])}
        dependencies = ", ".join(str(positions[key]) for key in mark.get("depends_on", []))
        if dependencies:
            criterion["guidance_html"] = paragraph("Depends on the earlier criterion: " + dependencies + ".")
        yield criterion


def convert(item, suffix):
    parts = item["parts"]
    written = suffix in WRITTEN
    if written:
        fields = []
        marks = item["marks"]
        criteria = [
            {"label": part["id"], "marking_criteria": list(marking_criteria(part))}
            for part in parts
        ]
    else:
        assert len(parts) == 1 and item["practice_points"] == 1
        if item["category"] == "mcq":
            part = parts[0]
            fields = [{"key": "answer", "label": "Answer", "type": "choice",
                       "expected": part["answer"]["canonical"],
                       "options": {option["id"]: markup(option["text"]) for option in part["options"]}}]
        else:
            fields = [{"key": key, "label": label, "type": kind, "expected": expected,
                       **({"variables": ["x"]} if kind == "ratio" else {})}
                      for key, label, kind, expected in SHORT[suffix]]
        marks = len(fields)
        criteria = [{"label": "a", "marking_criteria": [
            {"code": "B1", "marks": 1, "description_html": paragraph("Give the correct " + field["label"].lower() + ".")}
            for field in fields
        ]}]
    context = paragraph(item["context"]) if item.get("context", "").strip() else ""
    solution = sequence(parts, "solution")
    return {
        "id": item["id"], "family_uid": item["id"], "lesson": LESSONS[item["topic_key"]],
        "title": item["skill_tags"][0].replace("_", " ").replace("-", " ").capitalize(),
        "collection": "exam" if written else "short",
        "prompt_html": context + sequence(parts, "question"),
        "answer_html": solution, "solution_html": solution, "hint_html": sequence(parts, "hint"),
        "marks": marks, "difficulty": DIFFICULTY[item["difficulty"]], "fields": fields, "parts": criteria,
        "verification": "Pinned Functions authoring package; Stage 12A review.",
    }


def main():
    inventory = json.loads((ROOT / "docs/arena-content-import-manifest.json").read_text(encoding="utf-8"))
    batch = next(b for b in inventory["sourceBatches"] if b["arenaPackageKeys"] == ["9709-p1-functions"])
    archive = Path(inventory["sourceRoot"]) / batch["path"]
    assert sha256(archive.read_bytes()) == batch["sha256"], "Functions archive changed"
    [bank] = batch["questionBankFiles"]
    with ZipFile(archive) as source:
        data = source.read(bank["path"])
    assert sha256(data) == bank["sha256"], "Functions question bank changed"
    questions = []
    for item in json.loads(data)["questions"]:
        suffix = item["id"].removeprefix("9709-p1-fn-")
        if (item["category"] == "mcq" and suffix not in HELD_CHOICES) or suffix in SHORT or suffix in WRITTEN:
            assert "figure" not in item and item["delivery"] != "assessment_only"
            questions.append(convert(item, suffix))
    assert len(questions) == 41
    edition = {"version": "1.1.0", "preserveAllQuestions": True, "retiredQuestions": [],
               "practicePool": True, "questions": questions}
    OUTPUT.write_text(json.dumps(edition, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
