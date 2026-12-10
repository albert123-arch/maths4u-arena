"""Convert reviewed Trigonometry items from the pinned Stage 11 archive."""
import hashlib
import html
import json
import re
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "content/original/9709-p1/trigonometry-stage12a.json"
LESSONS = {
    "trigonometry-exact_values": "ratios",
    "trigonometry-graphs_inverses": "graphs",
    "trigonometry-identities": "identities",
    "trigonometry-equations": "equations",
    "trigonometry-quadratic_equations": "quadratics",
}
DIFFICULTY = {"Foundation": 1, "Core": 2, "Exam Standard": 3, "Advanced": 4}
HELD_CHOICES = {"mcq-025", "mcq-031"}
WRITTEN = {"exam-001", "exam-007", "exam-017", "exam-021", "exam-024"}
SHORT = {
    "short-001": ("Exact value", "number", "(sqrt(3)-sqrt(2))/2"),
    "short-002": ("Value of tan x", "number", "7/24"),
    "short-004": ("Exact value of sine", "number", "3/sqrt(58)"),
    "short-005": ("Period in radians", "number", "3*pi"),
    "short-006": ("Range", "set", "[-3,7)"),
    "short-008": ("Principal angle in radians", "number", "pi/6"),
    "short-010": ("Expression in u", "polynomial", "7-8*u^2"),
    "short-014": ("Full range", "set", "[-1/4,2]"),
    "short-016": ("All solutions in radians", "set", "{-5*pi/6,-pi/6}"),
    "short-019": ("All solutions in degrees", "set", "{0,180,360}"),
    "short-024": ("All solutions in radians", "set", "{pi/24,13*pi/24}"),
    "short-029": ("All solutions in radians", "set", "{0,2*pi/3,4*pi/3,2*pi}"),
    "short-031": ("All solutions in radians", "set", "{0,pi/3,pi,4*pi/3}"),
    "short-034": ("All solutions in radians", "set", "{-pi/2,-pi/4,0,pi/4}"),
    "short-035": ("All distinct solutions in radians", "set", "{pi/3,5*pi/3}"),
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
            option_id, expected = part["answer"]["canonical"].split(". ", 1)
            options = {option["id"]: option["text"] for option in part["options"]}
            assert options[option_id] == expected, item["id"]
            field = {"label": "Answer", "type": "choice", "expected": option_id,
                     "options": {key: markup(text) for key, text in options.items()}}
        else:
            label, kind, expected = SHORT[suffix]
            field = {"label": label, "type": kind, "expected": expected}
            if kind == "polynomial":
                field["variables"] = ["u"]
        fields = [{"key": "answer", **field}]
        marks = 1
        criteria = [{"label": "a", "marking_criteria": [
            {"code": "B1", "marks": 1, "description_html": paragraph("Give the complete correct answer.")}
        ]}]
    prompt = sequence(parts, "question")
    if suffix == "short-010":
        prompt += paragraph("Enter the expression using $u=\\cos x$.")
    solution = sequence(parts, "solution")
    return {
        "id": item["id"], "family_uid": item["id"], "lesson": LESSONS[item["topic_key"]],
        "title": item["skill_tags"][0].replace("_", " ").replace("-", " ").capitalize(),
        "collection": "exam" if written else "short",
        "prompt_html": prompt,
        "answer_html": solution, "solution_html": solution, "hint_html": sequence(parts, "hint"),
        "marks": marks, "difficulty": DIFFICULTY[item["difficulty"]], "fields": fields, "parts": criteria,
        "verification": "Pinned Trigonometry authoring package; Stage 12A review.",
    }


def normal_stem(source):
    text = html.unescape(re.sub(r"<[^>]*>", "", source)).lower()
    return re.sub(r"\\(?:left|right|displaystyle|quad)|\\[(),;]|[{}$\s]", "", text).replace("−", "-").strip(".")


def main():
    manifest = json.loads((ROOT / "docs/arena-content-import-manifest.json").read_text(encoding="utf-8"))
    batch = next(b for b in manifest["sourceBatches"] if b["arenaPackageKeys"] == ["9709-p1-trigonometry"])
    archive = Path(manifest["sourceRoot"]) / batch["path"]
    assert sha256(archive.read_bytes()) == batch["sha256"], "Trigonometry archive changed"
    [bank] = batch["questionBankFiles"]
    with ZipFile(archive) as source:
        data = source.read(bank["path"])
    assert sha256(data) == bank["sha256"], "Trigonometry question bank changed"
    base = json.loads((OUTPUT.parent / "trigonometry-v1.json").read_text(encoding="utf-8"))
    questions = []
    for item in json.loads(data)["questions"]:
        suffix = item["id"].removeprefix("9709-p1-trig-")
        if (item["category"] == "mcq" and suffix not in HELD_CHOICES) or suffix in SHORT or suffix in WRITTEN:
            assert not item.get("figure") and item["delivery"] == "practice"
            assert item["source"] == "Maths4U Arena original practice"
            questions.append(convert(item, suffix))
    assert len(questions) == 53
    assert not ({q["id"] for q in questions} & {q["id"] for q in base["questions"]})
    stems = {normal_stem(q["prompt_html"]) for q in questions}
    assert len(stems) == len(questions)
    assert not (stems & {normal_stem(q["prompt_html"]) for q in base["questions"]})
    edition = {"version": "1.1.0", "preserveAllQuestions": True, "retiredQuestions": [],
               "practicePool": True, "questions": questions}
    OUTPUT.write_text(json.dumps(edition, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
