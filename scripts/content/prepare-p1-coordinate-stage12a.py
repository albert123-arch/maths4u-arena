"""Convert reviewed Coordinate Geometry items from the pinned Stage 11 archive."""
import hashlib
import html
import json
import re
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "content/original/9709-p1/coordinate-geometry-stage12a.json"
LESSONS = {
    "geometry-distance-midpoint": "distance",
    "geometry-gradients": "directions",
    "geometry-straight-lines": "lines",
    "geometry-circles": "circles",
    "geometry-intersections": "intersections",
}
DIFFICULTY = {"Foundation": 1, "Core": 2, "Exam Standard": 3, "Advanced": 4}
HELD_CHOICES = {"mcq-009", "mcq-019"}
WRITTEN = {"exam-005", "exam-008", "exam-009", "exam-017", "exam-020"}
SHORT = {
    "short-001": ("Distance to 3 significant figures", "number", "8.06"),
    "short-002": ("Endpoint (x, y)", "pairs", "(6,-1)"),
    "short-005": ("All values of t", "set", "{-7,9}"),
    "short-008": ("Equation of the line", "equation", "x=7"),
    "short-009": ("Gradient", "number", "7/3"),
    "short-014": ("Equation of the perpendicular bisector", "equation", "y=2*x-3"),
    "short-016": ("Area", "number", "27"),
    "short-017": ("Foot of the perpendicular (x, y)", "pairs", "(11/5,27/5)"),
    "short-022": ("Allowed values of k", "set", "(-inf,17)"),
    "short-024": ("Equation of the tangent", "equation", "3*x+4*y=19"),
    "short-026": ("Both intersection points (x, y)", "pairs", "(1,-3);(1,5)"),
    "short-029": ("Allowed values of k", "set", "(-1,5)"),
    "short-030": ("Intersection point (x, y)", "pairs", "((5+sqrt(17))/2,(1+sqrt(17))/2)"),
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


def written_criteria(part):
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
        criteria = [{"label": part["id"], "marking_criteria": list(written_criteria(part))}
                    for part in parts]
    else:
        assert len(parts) == 1 and item["marks"] == 0
        part = parts[0]
        if item["category"] == "mcq":
            field = {"label": "Answer", "type": "choice", "expected": part["answer"]["canonical"],
                     "options": {option["id"]: markup(option["text"]) for option in part["options"]}}
        else:
            label, kind, expected = SHORT[suffix]
            field = {"label": label, "type": kind, "expected": expected}
            if kind == "equation":
                field["variables"] = ["x", "y"]
        fields = [{"key": "answer", **field}]
        marks = 1
        criteria = [{"label": "a", "marking_criteria": [
            {"code": "B1", "marks": 1, "description_html": paragraph("Give the complete correct answer.")}
        ]}]
    solution = sequence(parts, "solution")
    return {
        "id": item["id"], "family_uid": item["id"], "lesson": LESSONS[item["topic_key"]],
        "title": item["skill_tags"][0].replace("_", " ").replace("-", " ").capitalize(),
        "collection": "exam" if written else "short",
        "prompt_html": sequence(parts, "question"),
        "answer_html": solution, "solution_html": solution, "hint_html": sequence(parts, "hint"),
        "marks": marks, "difficulty": DIFFICULTY[item["difficulty"]], "fields": fields, "parts": criteria,
        "verification": "Pinned Coordinate Geometry authoring package; Stage 12A review.",
    }


def normal_stem(source):
    text = html.unescape(re.sub(r"<[^>]*>", "", source)).lower()
    return re.sub(r"\\(?:left|right|displaystyle|quad)|\\[(),;]|[{}$\s]", "", text).replace("−", "-").strip(".")


def main():
    manifest = json.loads((ROOT / "docs/arena-content-import-manifest.json").read_text(encoding="utf-8"))
    batch = next(b for b in manifest["sourceBatches"] if b["arenaPackageKeys"] == ["9709-p1-coordinate-geometry"])
    archive = Path(manifest["sourceRoot"]) / batch["path"]
    assert sha256(archive.read_bytes()) == batch["sha256"], "Coordinate Geometry archive changed"
    [bank] = batch["questionBankFiles"]
    with ZipFile(archive) as source:
        data = source.read(bank["path"])
    assert sha256(data) == bank["sha256"], "Coordinate Geometry question bank changed"
    base = json.loads((OUTPUT.parent / "coordinate-geometry-v1.json").read_text(encoding="utf-8"))
    questions = []
    for item in json.loads(data)["questions"]:
        suffix = item["id"].removeprefix("9709-p1-cg-")
        if (item["category"] == "mcq" and suffix not in HELD_CHOICES) or suffix in SHORT or suffix in WRITTEN:
            assert not item.get("figure") and item["delivery"] == "practice"
            assert item["source"] == "Maths4U Arena original practice"
            questions.append(convert(item, suffix))
    assert len(questions) == 46
    assert not ({q["id"] for q in questions} & {q["id"] for q in base["questions"]})
    stems = {normal_stem(q["prompt_html"]) for q in questions}
    assert len(stems) == len(questions)
    assert not (stems & {normal_stem(q["prompt_html"]) for q in base["questions"]})
    edition = {"version": "1.1.0", "preserveAllQuestions": True, "retiredQuestions": [],
               "practicePool": True, "questions": questions}
    OUTPUT.write_text(json.dumps(edition, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
