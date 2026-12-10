"""Convert reviewed Integration items from the pinned Stage 11 archive."""
import hashlib
import html
import json
import re
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "content/original/9709-p1/integration-stage12a.json"
LESSONS = {
    "reverse_differentiation": "conditions",
    "indefinite_integration": "power",
    "definite_integration": "power",
    "improper_integrals": "power",
    "curve_reconstruction": "curves",
    "geometric_areas": "areas",
    "further_area_problems": "areas",
    "volumes_of_revolution": "volumes",
}
DIFFICULTY = {"Foundation": 1, "Core": 2, "Exam Standard": 3, "Advanced": 4}
WRITTEN = {"exam-006", "exam-007", "exam-016", "exam-023", "exam-030"}
SHORT = {
    "short-016": ("Function f(x)", "polynomial", "2*x^3-x^2+11"),
    "short-017": ("Function f(x)", "expression", "7/2-2/x^2"),
    "short-019": ("Function f(x)", "polynomial", "x^3-6*x^2+34"),
    "short-020": ("Function f(x)", "polynomial", "4*(3*x+1)^3/9+59/9"),
    "short-021": ("Exact integral", "number", "3"),
    "short-022": ("Exact integral", "number", "8/5"),
    "short-023": ("Exact integral", "number", "-38/3"),
    "short-024": ("Exact integral", "number", "20"),
    "short-025": ("Exact area", "number", "32/3"),
    "short-026": ("Exact area", "number", "32/3"),
    "short-027": ("Exact area", "number", "32/3"),
    "short-028": ("Exact area", "number", "21/2"),
    "short-029": ("Positive value of p", "number", "2"),
    "short-034": ("Exact volume, including pi", "number", "62*pi/3"),
    "short-035": ("Exact volume, including pi", "number", "256*pi/5"),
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
    numbers = {mark["id"]: position for position, mark in enumerate(part["mark_scheme"], start=1)}
    for mark in part["mark_scheme"]:
        criterion = {"code": mark["type"] + str(mark["marks"]), "marks": mark["marks"],
                     "description_html": paragraph(mark["criterion"])}
        dependencies = ", ".join(str(numbers[key]) for key in mark.get("depends_on", []))
        if dependencies:
            criterion["guidance_html"] = paragraph("Depends on the earlier criterion: " + dependencies + ".")
        yield criterion


def convert(item, suffix):
    parts = item["parts"]
    written = suffix in WRITTEN
    multiple_choice = item["category"] == "mcq"
    if written:
        fields = []
        marks = item["marks"]
        criteria = [{"label": part["id"], "marking_criteria": list(written_criteria(part))}
                    for part in parts]
    else:
        assert len(parts) == 1 and item["marks"] == 0
        part = parts[0]
        if multiple_choice:
            options = dict(zip("ABCD", part["options"], strict=True))
            option_id = part["answer"]["canonical"]
            assert option_id in options, item["id"]
            field = {"label": "Answer", "type": "choice", "expected": option_id,
                     "options": {key: markup(text) for key, text in options.items()}}
        else:
            label, kind, expected = SHORT[suffix]
            field = {"label": label, "type": kind, "expected": expected}
            if kind in {"polynomial", "expression"}:
                field["variables"] = ["x"]
            if "*pi" in expected:
                field["constant"] = {"kind": "pi"}
        fields = [{"key": "answer", **field}]
        marks = 1
        criteria = [{"label": "a", "marking_criteria": [
            {"code": "B1", "marks": 1, "description_html": paragraph("Give the correct answer.")}
        ]}]
    answers = [{"answer": options[part["answer"]["canonical"]] if multiple_choice else part["answer"]["canonical"]}
               for part in parts]
    solutions = [{"solution": part["solution"] + (" " + answer["answer"]
                  if written and answer["answer"] not in part["solution"] else "")}
                 for part, answer in zip(parts, answers, strict=True)]
    stem = paragraph(item["stem"]) if item.get("stem") else ""
    return {
        "id": item["id"], "family_uid": item["id"], "lesson": LESSONS[item["topic_key"]],
        "title": item["skill_tags"][0].replace("_", " ").replace("-", " ").capitalize(),
        "collection": "exam" if written else "short",
        "prompt_html": stem + sequence(parts, "question"),
        "answer_html": sequence(answers, "answer"),
        "solution_html": sequence(solutions, "solution"), "hint_html": sequence(parts, "hint"),
        "marks": marks, "difficulty": DIFFICULTY[item["difficulty"]], "fields": fields, "parts": criteria,
        "verification": "Pinned Integration authoring package; Stage 12A review.",
    }


def normal_stem(source):
    text = html.unescape(re.sub(r"<[^>]*>", "", source)).lower()
    return re.sub(r"\\(?:left|right|displaystyle|quad)|\\[(),;]|[{}$\s]", "", text).replace("−", "-").strip(".")


def main():
    manifest = json.loads((ROOT / "docs/arena-content-import-manifest.json").read_text(encoding="utf-8"))
    batch = next(b for b in manifest["sourceBatches"] if b["arenaPackageKeys"] == ["9709-p1-integration"])
    archive = Path(manifest["sourceRoot"]) / batch["path"]
    assert sha256(archive.read_bytes()) == batch["sha256"], "Integration archive changed"
    [bank] = batch["questionBankFiles"]
    with ZipFile(archive) as source:
        data = source.read(bank["path"])
    assert sha256(data) == bank["sha256"], "Integration question bank changed"
    base = json.loads((OUTPUT.parent / "integration-v1.json").read_text(encoding="utf-8"))
    source_items = json.loads(data)["questions"]
    assert len(source_items) == 200
    questions = []
    for item in source_items:
        suffix = item["id"].removeprefix("9709-p1-int-")
        # Endpoint sums sit outside the selected Paper 1 practice scope.
        if (item["category"] == "mcq" and suffix != "mcq-017") or suffix in SHORT or suffix in WRITTEN:
            assert not item.get("asset") and item["delivery"] == "practice" and item["scope"] == "core"
            assert item["source"] == "Maths4U Arena original practice"
            questions.append(convert(item, suffix))
    assert len(questions) == 49
    assert not ({q["id"] for q in questions} & {q["id"] for q in base["questions"]})
    stems = {normal_stem(q["prompt_html"]) for q in questions}
    assert len(stems) == len(questions)
    assert not (stems & {normal_stem(q["prompt_html"]) for q in base["questions"]})
    edition = {"version": "1.1.0", "preserveAllQuestions": True, "retiredQuestions": [],
               "practicePool": True, "questions": questions}
    OUTPUT.write_text(json.dumps(edition, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
