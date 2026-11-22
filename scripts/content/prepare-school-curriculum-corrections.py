"""Generate the SC13–SC16 lesson and bank corrections.

Keep each published base manifest unchanged. The compact overlays carry only
corrected records. Study files are the canonical source of the inline checks.
"""

import argparse
from decimal import Decimal
import json
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[2] / "content/original"
PENTAGON_PROMPT = re.compile(r"Four interior angles of an irregular convex pentagon are (.+?)\. Find the fifth\.")
DEGREES = re.compile(r"\\\((\d+)\^\\circ\\\)")
REPAIRS = {"\times": r"\times", "вЂ™": "’", "В°": "°"}
SIGNIFICANT_ANSWER = re.compile(r"(Answer )\\\((-?\d+(?:\.\d+)?)(\\,\\mathrm\{(?:cm|m)\}(?:\^\{2\})?)\\\)( to 3 significant figures\.)")


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def write(path, data):
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def replace_text(data, replace):
    if isinstance(data, str):
        return replace(data)
    if isinstance(data, dict):
        return {key: replace_text(value, replace) for key, value in data.items()}
    if isinstance(data, list):
        return [replace_text(value, replace) for value in data]
    return data


def repair_symbols(text):
    for damaged, expected in REPAIRS.items():
        text = text.replace(damaged, expected)
    return text


def format_three_significant_figures(raw):
    value = Decimal(raw)
    exponent = value.adjusted()
    displayed = value.quantize(Decimal(1).scaleb(exponent - 2))
    # This change is only about the written precision. Leave any suspect
    # numeric value to a separate mathematical correction.
    if not value or displayed != value:
        return raw
    if exponent > 2 or (exponent == 2 and value % 10 == 0):
        mantissa = value.scaleb(-exponent)
        return rf"{mantissa:.2f}\times10^{{{exponent}}}"
    return f"{displayed:f}"


def repair_trigonometry(item):
    def format_answer(text):
        return SIGNIFICANT_ANSWER.sub(
            lambda match: rf"{match[1]}\({format_three_significant_figures(match[2])}{match[3]}\){match[4]}",
            repair_symbols(text),
        )
    return replace_text(item, format_answer)


def validate_convex_angles(angles):
    if len(angles) < 3 or not all(0 < angle < 180 for angle in angles) or sum(angles) != 180 * (len(angles) - 2):
        raise ValueError(f"Invalid strictly convex polygon angles: {angles}")


def complete_convex_pentagon(known):
    assert len(known) == 4
    fifth = 540 - sum(known)
    if fifth >= 180:
        # Increase two of the smaller source angles without changing the
        # number of given angles or the method students practise.
        known = [known[0] + 13, known[1] + 13, *known[2:]]
        fifth -= 26
    validate_convex_angles([*known, fifth])
    return known, fifth


def repair_pentagon(item):
    prompt_key = next((key for key in ("question", "prompt", "prompt_html") if key in item), None)
    if not prompt_key or not (match := PENTAGON_PROMPT.search(item[prompt_key])):
        return item
    known = [int(angle) for angle in DEGREES.findall(match.group(1))]
    original_fifth = 540 - sum(known)
    revised, fifth = complete_convex_pentagon(known)
    if known == revised:
        return item
    angles = ", ".join(rf"\({angle}^\circ\)" for angle in revised)
    old_answer, new_answer = (rf"\({answer}^\circ\)" for answer in (original_fifth, fifth))
    copy = replace_text(item, lambda text: text.replace(old_answer, new_answer))
    copy[prompt_key] = item[prompt_key].replace(match.group(1), angles)
    for field in [*copy.get("fields", []), copy.get("field", {})]:
        if field.get("expected") == str(original_fifth):
            field["expected"] = str(fifth)
    return copy


def repair_geometry_study(study):
    topic = study["igcse-0580-geometry-polygon-angles"]
    for section in topic["sections"]:
        section["blocks"] = [repair_pentagon(block) for block in section["blocks"]]
    for key in ("examples", "extraPractice"):
        topic[key] = [repair_pentagon(item) for item in topic[key]]
    return study


def make_edition(base, version, repair_question, repair_lesson):
    edition = {"version": version, "questions": [], "lessons": []}
    for key, repair in [("questions", repair_question), ("lessons", repair_lesson)]:
        for item in base[key]:
            corrected = repair(item)
            if item != corrected:
                edition[key].append(corrected)
    return edition


def check_or_write(path, value, check):
    if check:
        assert read(path) == value, f"Missing or mismatched correction: {path}"
    else:
        write(path, value)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="verify the tracked output without writing")
    args = parser.parse_args()
    clean = lambda item: replace_text(item, repair_symbols)
    identity = lambda item: item
    work = [
        ("0580", "geometry", "geometry-study.json", "1.0.2", repair_pentagon, identity, repair_geometry_study),
        ("0580", "percentages", "percentages-study.json", "1.0.1", clean, clean, clean),
        ("0580", "trigonometry", "trigonometry-study.json", "1.0.1", clean, clean, repair_trigonometry),
        ("0862", "stage-9-number-and-calculation", "stage-9-study.json", "1.0.2", clean, clean, clean),
    ]
    for course, chapter, study_name, version, question, lesson, study in work:
        directory = ROOT / course
        study_path = directory / study_name
        overlay_path = directory / f"{chapter}-curriculum-revision.json"
        corrected = study(read(study_path))
        base = read(directory / f"{chapter}-v1.json")
        edition = make_edition(base, version, question, lesson)
        check_or_write(study_path, corrected, args.check)
        check_or_write(overlay_path, edition, args.check)
        print(f"{course} {chapter} {version}: {len(edition['questions'])} questions, {len(edition['lessons'])} lessons")

    assert complete_convex_pentagon([74, 88, 95, 103])[1] == 154
    assert complete_convex_pentagon([72, 92, 96, 103])[1] == 177
    assert format_three_significant_figures("20") == "20.0"
    assert format_three_significant_figures("0.025") == "0.0250"
    assert format_three_significant_figures("1000") == r"1.00\times10^{3}"
    try:
        validate_convex_angles([74, 88, 95, 103, 180])
    except ValueError:
        pass
    else:
        raise AssertionError("A straight angle must fail strict convexity")


if __name__ == "__main__":
    main()
