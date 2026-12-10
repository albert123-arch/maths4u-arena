"""Convert reviewed Differentiation items from the pinned Stage 11 archive."""
import hashlib
import html
import json
import re
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "content/original/9709-p1/differentiation-stage12a.json"
LESSONS = {
    "meaning_of_derivative": "derivatives",
    "power_rule": "derivatives",
    "chain_rule": "derivatives",
    "second_derivatives": "derivatives",
    "tangents_normals": "tangents",
    "monotonicity": "behaviour",
    "stationary_points": "behaviour",
    "connected_rates": "rates",
    "practical_calculus": "rates",
    "optimisation": "optimisation",
}
DIFFICULTY = {"Foundation": 1, "Core": 2, "Exam Standard": 3, "Advanced": 4}
WRITTEN = {"exam-023", "exam-025", "exam-031", "exam-034", "exam-039"}
SHORT = {
    "short-001": [("answer", "Derivative", "polynomial", "x*(35*x^3-6)")],
    "short-002": [("answer", "Derivative", "expression", "2*(x^2-6)/x^4")],
    "short-007": [("answer", "Derivative", "polynomial", "12*(2*x-7)^5")],
    "short-008": [("answer", "Derivative", "expression", "-12*(x+1)/(x^2+2*x+4)^3")],
    "short-014": [("answer", "Second derivative", "polynomial", "6*x*(4*x-5)")],
    "short-015": [("answer", "Second derivative", "expression", "324/(3*x+4)^4")],
    "short-018": [("derivative", "First derivative", "polynomial", "9*x^2-7"),
                  ("value", "Derivative at x = 2", "number", "29")],
    "short-021": [("answer", "Chord gradient", "number", "31/5")],
    "short-022": [("answer", "Equation of the tangent", "equation", "y=-4*x+1")],
    "short-023": [("answer", "Equation of the normal", "equation", "y=-x/2")],
    "short-024": [("answer", "Equation of the normal", "equation", "x=2")],
    "short-025": [("answer", "Both points (x, y)", "pairs", "(-2,-4);(2,4)")],
    "short-026": [("answer", "Where the gradient is positive", "set", "(-inf,-1) U (3,inf)")],
    "short-027": [("answer", "Where the gradient is negative", "set", "(0,3)")],
    "short-030": [("answer", "Least gradient", "number", "-5")],
    "short-031": [("answer", "Value of k", "number", "-9/2")],
    "short-032": [("answer", "Greatest value", "number", "14")],
    "short-034": [("answer", "Least value", "number", "20")],
    "short-035": [("answer", "Signed rate dy/dt", "number", "10")],
    "short-037": [("answer", "All possible x-values", "set", "{-3,3}")],
    "short-038": [("answer", "Signed area rate (cm²/s)", "number", "-24*pi/5")],
    "short-039": [("answer", "Rate of change of side length (cm/s)", "number", "1")],
    "short-040": [("answer", "Fraction of total capacity", "number", "1/27")],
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
    for mark in part["mark_scheme"]:
        criterion = {"code": mark["type"] + str(mark["marks"]), "marks": mark["marks"],
                     "description_html": paragraph(mark["criterion"])}
        dependencies = ", ".join(str(index + 1) for index in mark.get("dependent_on", []))
        if dependencies:
            criterion["guidance_html"] = paragraph("Depends on the earlier criterion: " + dependencies + ".")
        if mark.get("follow_through"):
            criterion["guidance_html"] = criterion.get("guidance_html", "") + paragraph(mark["follow_through"])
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
            option_id = part["answer"]["canonical"]
            options = {option["id"]: option["text"] for option in part["options"]}
            assert option_id in options, item["id"]
            fields = [{"key": "answer", "label": "Answer", "type": "choice", "expected": option_id,
                       "options": {key: markup(text) for key, text in options.items()}}]
        else:
            fields = [{"key": key, "label": label, "type": kind, "expected": expected,
                       **({"variables": ["x", "y"]} if kind == "equation" else
                          {"variables": ["x"]} if kind in {"polynomial", "expression"} else {})}
                      for key, label, kind, expected in SHORT[suffix]]
        marks = len(fields)
        criteria = [{"label": "a", "marking_criteria": [
            {"code": "B1", "marks": 1, "description_html": paragraph("Give the correct " + field["label"].lower() + ".")}
            for field in fields
        ]}]
    answer_parts = [
        {"answer": next(option["text"] for option in part["options"]
                        if option["id"] == part["answer"]["canonical"])
         if item["category"] == "mcq" else part["answer"]["canonical"]}
        for part in parts
    ]
    solution_parts = [
        {"solution": part["solution"] + (" " + part["answer"]["canonical"]
                     if written and part["answer"]["canonical"] not in part["solution"] else "")}
        for part in parts
    ]
    solution = sequence(solution_parts, "solution")
    return {
        "id": item["id"], "family_uid": item["id"], "lesson": LESSONS[item["topic_key"]],
        "title": item["skill_tags"][0].replace("_", " ").replace("-", " ").capitalize(),
        "collection": "exam" if written else "short",
        "prompt_html": sequence(parts, "question"),
        "answer_html": sequence(answer_parts, "answer"), "solution_html": solution, "hint_html": sequence(parts, "hint"),
        "marks": marks, "difficulty": DIFFICULTY[item["difficulty"]], "fields": fields, "parts": criteria,
        "verification": "Pinned Differentiation authoring package; Stage 12A review.",
    }


def normal_stem(source):
    text = html.unescape(re.sub(r"<[^>]*>", "", source)).lower()
    return re.sub(r"\\(?:left|right|displaystyle|quad)|\\[(),;]|[{}$\s]", "", text).replace("−", "-").strip(".")


def main():
    manifest = json.loads((ROOT / "docs/arena-content-import-manifest.json").read_text(encoding="utf-8"))
    batch = next(b for b in manifest["sourceBatches"] if b["arenaPackageKeys"] == ["9709-p1-differentiation"])
    archive = Path(manifest["sourceRoot"]) / batch["path"]
    assert sha256(archive.read_bytes()) == batch["sha256"], "Differentiation archive changed"
    [bank] = batch["questionBankFiles"]
    with ZipFile(archive) as source:
        data = source.read(bank["path"])
    assert sha256(data) == bank["sha256"], "Differentiation question bank changed"
    base = json.loads((OUTPUT.parent / "differentiation-v1.json").read_text(encoding="utf-8"))
    source_items = json.loads(data)["questions"]
    assert len(source_items) == 220
    questions = []
    for item in source_items:
        suffix = item["id"].removeprefix("9709-p1-diff-")
        if item["category"] == "mcq" or suffix in SHORT or suffix in WRITTEN:
            assert not item.get("figure") and item["delivery"] == "practice" and item["scope"] == "core"
            assert item["source"] == "Maths4U Arena original practice"
            questions.append(convert(item, suffix))
    assert len(questions) == 64
    assert not ({q["id"] for q in questions} & {q["id"] for q in base["questions"]})
    stems = {normal_stem(q["prompt_html"]) for q in questions}
    assert len(stems) == len(questions)
    assert not (stems & {normal_stem(q["prompt_html"]) for q in base["questions"]})
    edition = {"version": "1.1.0", "preserveAllQuestions": True, "retiredQuestions": [],
               "practicePool": True, "questions": questions}
    OUTPUT.write_text(json.dumps(edition, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
