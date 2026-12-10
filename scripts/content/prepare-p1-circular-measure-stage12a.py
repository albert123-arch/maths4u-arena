"""Convert reviewed Circular Measure items from the pinned Stage 11 archive."""
import hashlib
import html
import json
import re
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "content/original/9709-p1/circular-measure-stage12a.json"
LESSONS = {
    "circular-measure-radians": "radians",
    "circular-measure-arc_length": "arcs",
    "circular-measure-sector_area": "sectors",
    "circular-measure-segments": "segments",
    "circular-measure-composite_sectors": "composites",
}
DIFFICULTY = {"Foundation": 1, "Core": 2, "Exam Standard": 3, "Advanced": 4}
HELD_CHOICES = {"mcq-006", "mcq-021"}
WRITTEN = {"exam-001", "exam-002", "exam-008", "exam-010", "exam-013"}
SHORT = {
    "short-002": ("Angle in degrees", "110"),
    "short-003": ("Angle in degrees to 3 significant figures", "48.7"),
    "short-004": ("Total sweep in degrees", "450"),
    "short-005": ("Exact arc length (m)", "33*pi/7"),
    "short-007": ("Exact angle in radians", "5/3"),
    "short-008": ("Exact major arc length (cm)", "18*pi-7"),
    "short-009": ("Exact distance (m)", "63*pi/25"),
    "short-010": ("Exact sector area (cm²)", "13*pi"),
    "short-012": ("Radius (cm)", "7"),
    "short-014": ("Greatest area (cm²)", "169"),
    "short-016": ("Exact distance from centre to chord (cm)", "sqrt(51)"),
    "short-017": ("Exact minor segment area (cm²)", "9*pi-18"),
    "short-018": ("Exact major segment area (cm²)", "49*pi-8"),
    "short-019": ("Exact annular sector area", "21*pi/8"),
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
            field = {"label": "Answer", "type": "choice", "expected": part["answer"]["correct_option_id"],
                     "options": {option["id"]: markup(option["text"]) for option in part["options"]}}
        else:
            label, expected = SHORT[suffix]
            field = {"label": label, "type": "number", "expected": expected}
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
        "verification": "Pinned Circular Measure authoring package; Stage 12A review.",
    }


def normal_stem(source):
    text = html.unescape(re.sub(r"<[^>]*>", "", source)).lower()
    return re.sub(r"\\(?:left|right|displaystyle|quad)|\\[(),;]|[{}$\s]", "", text).replace("−", "-").strip(".")


def main():
    manifest = json.loads((ROOT / "docs/arena-content-import-manifest.json").read_text(encoding="utf-8"))
    batch = next(b for b in manifest["sourceBatches"] if b["arenaPackageKeys"] == ["9709-p1-circular-measure"])
    archive = Path(manifest["sourceRoot"]) / batch["path"]
    assert sha256(archive.read_bytes()) == batch["sha256"], "Circular Measure archive changed"
    [bank] = batch["questionBankFiles"]
    with ZipFile(archive) as source:
        data = source.read(bank["path"])
    assert sha256(data) == bank["sha256"], "Circular Measure question bank changed"
    base = json.loads((OUTPUT.parent / "circular-measure-v1.json").read_text(encoding="utf-8"))
    lesson_ids = {lesson["key"]: lesson["id"] for lesson in base["lessons"]}
    questions = []
    for item in json.loads(data)["questions"]:
        suffix = item["id"].removeprefix("9709-p1-cm-")
        if (item["category"] == "mcq" and suffix not in HELD_CHOICES) or suffix in SHORT or suffix in WRITTEN:
            assert not item.get("figure") and item["delivery"] == "practice"
            assert item["source"] == "Maths4U Arena original practice"
            assert lesson_ids[LESSONS[item["topic_key"]]] == item["suggested_existing_topic_id"]
            questions.append(convert(item, suffix))
    assert len(questions) == 41
    assert not ({q["id"] for q in questions} & {q["id"] for q in base["questions"]})
    stems = {normal_stem(q["prompt_html"]) for q in questions}
    assert len(stems) == len(questions)
    assert not (stems & {normal_stem(q["prompt_html"]) for q in base["questions"]})
    edition = {"version": "1.1.0", "preserveAllQuestions": True, "retiredQuestions": [],
               "practicePool": True, "questions": questions}
    OUTPUT.write_text(json.dumps(edition, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
