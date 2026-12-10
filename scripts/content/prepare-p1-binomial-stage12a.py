"""Convert reviewed Binomial Expansion items from the pinned Stage 11 archive."""
import hashlib
import html
import json
import re
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "content/original/9709-p1/binomial-expansion-stage12a.json"
LESSONS = {
    "binomial-expansion-finite-expansions": "expansion",
    "binomial-expansion-general-term": "general_term",
    "binomial-expansion-coefficient-products": "products",
    "binomial-expansion-parameters": "parameters",
    "binomial-expansion-approximations": "approximations",
}
DIFFICULTY = {"Foundation": 1, "Core": 2, "Exam Standard": 3, "Advanced": 4}
WRITTEN = {"exam-002", "exam-005", "exam-010", "exam-011", "exam-014"}
SHORT = {
    "short-001": ("Coefficient of x^3", "number", "-4320"),
    "short-002": ("Constant term", "number", "112"),
    "short-003": ("Constant coefficient", "number", "0"),
    "short-004": ("Coefficient of x^2", "number", "45"),
    "short-005": ("Coefficient of x^2", "number", "-21"),
    "short-006": ("Constant term", "number", "32"),
    "short-007": ("Coefficient of x^2", "number", "80"),
    "short-008": ("Coefficient of x^3", "number", "320"),
    "short-009": ("Expanded polynomial", "polynomial", "-1+6*x-12*x^2+8*x^3"),
    "short-010": ("Expression in m", "polynomial", "m*(m-1)*(m-2)/6"),
    "short-011": ("Fourth term", "polynomial", "-2000*x^3"),
    "short-013": ("All real values of k", "set", "{-3,3}"),
    "short-014": ("Positive integer n", "number", "7"),
    "short-015": ("Estimate using terms through x^2", "number", "1.0824"),
    "short-016": ("Exact integer", "number", "14"),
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
        criterion = {"code": mark["code"], "marks": mark["marks"],
                     "description_html": paragraph(mark["criterion"])}
        dependencies = ", ".join(str(index + 1) for index in mark["dependent_on"])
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
            option_id = part["answer"]["correct_option_id"]
            options = {option["id"]: option["text"] for option in part["options"]}
            assert options[option_id] == part["answer"]["canonical"], item["id"]
            fields = [{"key": "answer", "label": "Answer", "type": "choice", "expected": option_id,
                       "options": {key: markup(text) for key, text in options.items()}}]
        else:
            label, kind, expected = SHORT[suffix]
            field = {"key": "answer", "label": label, "type": kind, "expected": expected}
            if kind == "polynomial":
                field["variables"] = ["m" if suffix == "short-010" else "x"]
            if suffix == "short-009":
                field["form"] = "expanded"
            fields = [field]
        marks = len(fields)
        criteria = [{"label": "a", "marking_criteria": [
            {"code": "B1", "marks": 1, "description_html": paragraph("Give the correct " + field["label"].lower() + ".")}
            for field in fields
        ]}]
    answer_parts = [{"answer": part["answer"]["canonical"]} for part in parts]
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
        "verification": "Pinned Binomial Expansion authoring package; Stage 12A review.",
    }


def normal_stem(source):
    text = html.unescape(re.sub(r"<[^>]*>", "", source)).lower()
    return re.sub(r"\\(?:left|right|displaystyle|quad)|\\[(),;]|[{}$\s]", "", text).replace("−", "-").strip(".")


def main():
    manifest = json.loads((ROOT / "docs/arena-content-import-manifest.json").read_text(encoding="utf-8"))
    batch = next(b for b in manifest["sourceBatches"] if "9709-p1-binomial-expansion" in b["arenaPackageKeys"])
    archive = Path(manifest["sourceRoot"]) / batch["path"]
    assert sha256(archive.read_bytes()) == batch["sha256"], "Binomial Expansion archive changed"
    [bank] = batch["questionBankFiles"]
    with ZipFile(archive) as source:
        data = source.read(bank["path"])
    assert sha256(data) == bank["sha256"], "Binomial Expansion question bank changed"
    base = json.loads((OUTPUT.parent / "binomial-expansion-v1.json").read_text(encoding="utf-8"))
    binomial_items = [item for item in json.loads(data)["questions"] if item["topic_key"] in LESSONS]
    assert len(binomial_items) == 86
    questions = []
    for item in binomial_items:
        suffix = item["id"].removeprefix("9709-p1-binomial-expansion-")
        if item["category"] == "mcq" or suffix in SHORT or suffix in WRITTEN:
            assert not item.get("figure") and item["delivery"] == "practice" and item["scope"] == "core"
            assert item["source"] == "Maths4U Arena original practice"
            questions.append(convert(item, suffix))
    assert len(questions) == 36
    assert not ({q["id"] for q in questions} & {q["id"] for q in base["questions"]})
    stems = {normal_stem(q["prompt_html"]) for q in questions}
    assert len(stems) == len(questions)
    assert not (stems & {normal_stem(q["prompt_html"]) for q in base["questions"]})
    edition = {"version": "1.1.0", "preserveAllQuestions": True, "retiredQuestions": [],
               "practicePool": True, "questions": questions}
    OUTPUT.write_text(json.dumps(edition, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
