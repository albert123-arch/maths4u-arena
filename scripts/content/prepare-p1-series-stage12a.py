"""Convert reviewed Series items from the pinned Stage 11 archive."""
import hashlib
import html
import json
import re
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "content/original/9709-p1/series-stage12a.json"
LESSONS = {
    "series-arithmetic": "arithmetic",
    "series-geometric": "geometric",
    "series-arithmetic-conditions": "ap_conditions",
    "series-geometric-conditions": "gp_conditions",
    "series-modelling": "applications",
}
DIFFICULTY = {"Foundation": 1, "Core": 2, "Exam Standard": 3, "Advanced": 4}
WRITTEN = {"exam-003", "exam-007", "exam-010", "exam-014", "exam-016"}
SHORT = {
    "short-002": [("answer", "Sum", "number", "340")],
    "short-003": [("first", "First term a", "number", "36"),
                  ("difference", "Common difference d", "number", "-3")],
    "short-004": [("answer", "Sum of the terms", "number", "162")],
    "short-005": [("answer", "Term u_n in n", "polynomial", "6*n-11")],
    "short-006": [("answer", "Value of p", "number", "5/3")],
    "short-007": [("answer", "Index of the first strictly positive term", "number", "4")],
    "short-009": [("answer", "Sum of the first five terms", "number", "55")],
    "short-010": [("first", "First term a", "number", "-6"),
                  ("ratio", "Common ratio r", "number", "-2")],
    "short-011": [("answer", "All ratios", "set", "{-1/2,1/2}")],
    "short-012": [("answer", "Sum to infinity", "number", "27/2")],
    "short-013": [("answer", "Sum strictly after term 4", "number", "5/4")],
    "short-014": [("answer", "Allowed values of t", "set", "(1/3,1)")],
    "short-015": [("answer", "Exact fraction", "number", "3/11")],
    "short-016": [("answer", "First day", "number", "7")],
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
            fields = [{"key": key, "label": label, "type": kind, "expected": expected,
                       **({"variables": ["n"]} if kind == "polynomial" else {})}
                      for key, label, kind, expected in SHORT[suffix]]
        marks = len(fields)
        criteria = [{"label": "a", "marking_criteria": [
            {"code": "B1", "marks": 1, "description_html": paragraph("Give the correct " + field["label"].lower() + ".")}
            for field in fields
        ]}]
    solution = sequence(parts, "solution")
    return {
        "id": item["id"], "family_uid": item["id"], "lesson": LESSONS[item["topic_key"]],
        "title": item["skill_tags"][0].replace("_", " ").replace("-", " ").capitalize(),
        "collection": "exam" if written else "short",
        "prompt_html": sequence(parts, "question"),
        "answer_html": solution, "solution_html": solution, "hint_html": sequence(parts, "hint"),
        "marks": marks, "difficulty": DIFFICULTY[item["difficulty"]], "fields": fields, "parts": criteria,
        "verification": "Pinned Series authoring package; Stage 12A review.",
    }


def normal_stem(source):
    text = html.unescape(re.sub(r"<[^>]*>", "", source)).lower()
    return re.sub(r"\\(?:left|right|displaystyle|quad)|\\[(),;]|[{}$\s]", "", text).replace("−", "-").strip(".")


def main():
    manifest = json.loads((ROOT / "docs/arena-content-import-manifest.json").read_text(encoding="utf-8"))
    batch = next(b for b in manifest["sourceBatches"] if "9709-p1-series" in b["arenaPackageKeys"])
    archive = Path(manifest["sourceRoot"]) / batch["path"]
    assert sha256(archive.read_bytes()) == batch["sha256"], "Series archive changed"
    [bank] = batch["questionBankFiles"]
    with ZipFile(archive) as source:
        data = source.read(bank["path"])
    assert sha256(data) == bank["sha256"], "Series question bank changed"
    base = json.loads((OUTPUT.parent / "series-v1.json").read_text(encoding="utf-8"))
    series_items = [item for item in json.loads(data)["questions"] if item["topic_key"] in LESSONS]
    assert len(series_items) == 94
    questions = []
    for item in series_items:
        suffix = item["id"].removeprefix("9709-p1-series-")
        if item["category"] == "mcq" or suffix in SHORT or suffix in WRITTEN:
            assert not item.get("figure") and item["delivery"] == "practice" and item["scope"] == "core"
            assert item["source"] == "Maths4U Arena original practice"
            questions.append(convert(item, suffix))
    assert len(questions) == 35
    assert not ({q["id"] for q in questions} & {q["id"] for q in base["questions"]})
    stems = {normal_stem(q["prompt_html"]) for q in questions}
    assert len(stems) == len(questions)
    assert not (stems & {normal_stem(q["prompt_html"]) for q in base["questions"]})
    edition = {"version": "1.1.0", "preserveAllQuestions": True, "retiredQuestions": [],
               "practicePool": True, "questions": questions}
    OUTPUT.write_text(json.dumps(edition, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
