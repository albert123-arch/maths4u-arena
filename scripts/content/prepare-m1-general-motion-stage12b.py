"""Convert the pinned General Motion archive into the existing Kinematics routes."""
from collections import Counter, defaultdict
from functools import partial
from pathlib import Path
from zipfile import ZipFile
import json
import math
import re
import xml.etree.ElementTree as ET

from m1_stage12b_source import (CONTENT, ROOT, convert, field, image_markup, load_sources,
                               normal_stem, ordered, paragraphs, question_asset, sha, statement, study_module)

TOPICS = {"orig_9709_m1_kin_variable", "orig_9709_m1_kin_piecewise"}
ORIGIN = "Original Maths4U Arena practice; not an official Cambridge question."
ORDER = {"mcq": 0, "short": 1, "exam": 2, "proof": 3, "advanced": 4}
SVG_NS = "http://www.w3.org/2000/svg"
FOLDER = "stage12b-general-motion"


def read(path):
    return json.loads(path.read_bytes())


def write(name, value):
    (CONTENT / name).write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def motion_field(question, part):
    contract = part["accepted_answer_formats"]
    kind = contract["type"]
    if kind == "mcq":
        options = [{"id": chr(65 + index), "text": option} for index, option in enumerate(part["options"])]
        assert options[contract["correct_index"]] == {"id": contract["correct_option"], "text": part["correct_answer"]}
        return field({**part, "options": options})
    if kind == "numeric":
        return field(part)
    unit = contract.get("units", "")
    label = f"Answer ({unit})" if unit else "Answer"
    if kind == "expression":
        assert contract["variable"] == "t"
        match = re.search(r"0\\leq\s*t\\leq\s*(\d+)", question["question"])
        lower = 0 if match or re.search(r"t(?:>|\\geq)\s*0", question["question"]) else None
        upper = int(match[1]) if match else None
        expected = contract["exact"]
        spec = {"kind": "motionFormula", "expected": expected, "unit": unit,
                "lower": lower, "upper": upper, "lowerOpen": "t>0" in question["question"]}
    elif kind == "unordered_numeric_set":
        values = contract["values"]
        components = [{"kind": "scalar", "expected": value, "precision": "3sf", "unit": unit} for value in values]
        expected = ", ".join(values)
        spec = components[0] if len(components) == 1 else {"kind": "set", "items": components}
    else:
        assert kind == "interval_union"
        intervals = [{"kind": "interval", "variable": "t", "lowerInclusive": item["lower_closed"],
                      "upperInclusive": item["upper_closed"],
                      **{key: {"kind": "scalar", "expected": item[key], "precision": "exact", "unit": ""}
                         for key in ("lower", "upper")}} for item in contract["intervals"]]
        expected = " ∪ ".join(("[" if i["lowerInclusive"] else "(") + i["lower"]["expected"] + ", " +
                               i["upper"]["expected"] + ("]" if i["upperInclusive"] else ")") for i in intervals)
        spec = intervals[0] if len(intervals) == 1 else {"kind": "intervalUnion", "intervals": intervals}
        label = "Time interval(s)"
    return {"key": "answer", "type": "number", "label": label, "expected": expected, "mechanics": spec}


def motion_svg(archive, name):
    assert re.fullmatch(r"svg/[a-zA-Z0-9_-]+\.svg", name)
    return flatten_matplotlib_svg(archive.read(name), name)


def flatten_matplotlib_svg(data, name):
    """Flatten Matplotlib's local tick references and CSS into Arena's SVG subset."""
    source = ET.fromstring(data)
    ids = {node.get("id"): node for node in source.iter() if node.get("id")}
    _, _, w, h = map(float, source.attrib["viewBox"].split())
    width, height = math.ceil(w), math.ceil(h)
    tags = {"g", "path", "text", "rect", "clipPath", "defs", "line", "circle", "polygon", "polyline", "tspan"}
    attributes = {"id", "d", "x", "y", "width", "height", "transform", "clip-path", "fill", "fill-opacity", "stroke",
                   "stroke-width", "stroke-linejoin", "stroke-linecap", "stroke-dasharray", "stroke-dashoffset", "opacity", "font-size",
                  "font-family", "font-weight", "font-style", "text-anchor"}

    def copy(node):
        tag = node.tag.rsplit("}", 1)[-1]
        if tag in {"metadata", "style"}:
            return None
        attrs = {key: value for key, value in node.attrib.items() if key in attributes}
        if tag == "use":
            ref = node.attrib["{http://www.w3.org/1999/xlink}href"]
            assert re.fullmatch(r"#[\w-]+", ref)
            target = ids[ref[1:]]
            assert target.tag == f"{{{SVG_NS}}}path" and not list(target)
            attrs["d"] = target.attrib["d"]
            attrs["transform"] = f"translate({attrs.pop('x', '0')} {attrs.pop('y', '0')})"
            tag = "path"
        assert tag in tags, (name, tag)
        if tag == "path":
            attrs.update({"stroke-linejoin": "round", "stroke-linecap": "butt"})
        for declaration in node.get("style", "").strip("; ").split(";"):
            if not declaration.strip():
                continue
            key, value = map(str.strip, declaration.split(":", 1))
            if key == "font":
                size = re.search(r"([\d.]+)px", value)
                assert size, value
                attrs.update({"font-family": "DejaVu Sans, sans-serif", "font-size": size[1]})
                if "700" in value or "bold" in value:
                    attrs["font-weight"] = "bold"
            elif key not in {"stroke-opacity", "font-stretch"}:
                assert key in attributes, (name, key)
                attrs[key] = value
        if attrs.get("font-style") == "oblique":
            attrs["font-style"] = "italic"
        for key, value in attrs.items():
            assert not re.search(r"[<>\\]|(?:javascript|data|https?):|//", value, re.I)
            assert "url(" not in value or (key == "clip-path" and re.fullmatch(r"url\(#[a-zA-Z][\w-]*\)", value))
        result = ET.Element(tag, attrs)
        result.text = node.text if tag in {"text", "tspan"} else None
        for child in node:
            item = copy(child)
            if item is not None:
                result.append(item)
        return result

    root = ET.Element("svg", {"xmlns": SVG_NS, "viewBox": source.attrib["viewBox"],
                              "width": str(width), "height": str(height), "role": "img"})
    title = ET.SubElement(root, "title")
    title.text = " · ".join(dict.fromkeys(node.text for node in source.iter(f"{{{SVG_NS}}}text")
                                            if node.text and re.search(r"[a-zA-Z]{3}", node.text)))
    root.set("aria-label", title.text or "Motion graph")
    for node in source:
        item = copy(node)
        if item is not None:
            root.append(item)
    return ET.tostring(root, encoding="utf-8"), root, width, height


def plot_names(question):
    return [part["solution_svg"] for part in question["parts"] if part.get("solution_svg")]


def select(module, by_id, formative, seen):
    items = [by_id[uid] for uid in module["practice_ids"] if uid != formative and by_id[uid]["type"] in ORDER]
    families = set()
    counts = Counter()
    choice_limit = 1 if module["module_id"][-2:] in {"02", "03", "05", "10"} else 2
    def priority(q):
        contract = q["parts"][0]["accepted_answer_formats"]["type"]
        return ORDER[q["type"]], not (plot_names(q) or contract in {"interval_union", "expression", "unordered_numeric_set"})

    for q in sorted(items, key=priority):
        kind = q["type"]
        family = (kind if kind in {"mcq", "short"} else "written", q["id"] if kind == "mcq" else q["model_family"])
        stem = normal_stem(statement(q))
        if family in families or stem in seen or counts[kind] >= {"mcq": choice_limit, "short": 2}.get(kind, 100):
            continue
        families.add(family)
        seen.add(stem)
        counts[kind] += 1
        yield q


def diagnostics(question):
    [part] = question["parts"]
    return {"kind": "check", "id": question["id"], "title": "Prerequisite check", "prompt": statement(question),
            "fields": [motion_field(question, part)], "hint": paragraphs(part["hint"]), "solution": paragraphs(part["solution"])}


def revision(archive):
    source = archive.read("revision_sheet.md").decode("utf-8").split("---", 2)[2]
    formula, rest = source.strip().split("\n\n", 1)
    table = '<table><thead><tr><th scope="col">Question</th><th scope="col">Condition or method</th></tr></thead><tbody>'
    for line in rest.splitlines():
        if line.startswith("| ") and not line.startswith("| Question "):
            left, right = (cell.strip() for cell in line.strip("|").split("|"))
            table += f'<tr><th scope="row">{left}</th><td>{right}</td></tr>'
    from m1_stage12b_source import markup
    # Convert math delimiters in the source cells while keeping the semantic table.
    table = re.sub(r">(.*?)<", lambda m: ">" + markup(m[1]) + "<", table)
    return {"body": paragraphs(formula) + table + "</tbody></table>",
            "checks": paragraphs(rest.split("**Final checks:**", 1)[1].strip()),
            "examTip": paragraphs("Use the time interval in the question and compare the one-sided values at a join.")}


def main():
    inventory = read(ROOT / "docs/arena-content-import-manifest.json")
    batch = next(b for b in inventory["sourceBatches"] if b["stage"] == "12B" and b["order"] == 5)
    source = Path(inventory["sourceRoot"]) / batch["path"]
    assert sha(source.read_bytes()) == batch["sha256"], "General Motion archive changed"
    base = read(CONTENT / "kinematics-v1.json")
    lesson_keys = {lesson["id"]: lesson["key"] for lesson in base["lessons"] if lesson["id"] in TOPICS}
    installed = base["questions"] + read(CONTENT / "kinematics-stage12b-velocity.json")["questions"]
    seen = {normal_stem(q["prompt_html"]) for q in installed}
    seen_ids = {q["id"] for q in installed}
    study = defaultdict(lambda: {"sections": [], "examples": [], "extraPractice": []})
    edition = {"version": "1.2.0", "preserveAllQuestions": True, "retiredQuestions": [], "practicePool": True,
               "questions": [], "assets": []}
    with ZipFile(source) as archive:
        load_sources(archive, batch)
        lessons, bank, worked = (json.loads(archive.read(name + ".json")) for name in ("lessons", "question_bank", "worked_examples"))
        assert (len(lessons), len(bank), len(worked)) == (12, 220, 60)
        assert all(q["origin"] == ORIGIN for q in bank + worked)
        by_id = {q["id"]: q for q in bank + worked}
        assert len(by_id) == 280 and set(lesson_keys) == TOPICS
        for name in ("A", "B"):
            paper = json.loads(archive.read(f"chapter_tests/test_{name}.json"))
            assert sum(q["marks"] for q in paper) == 30
        for topic in TOPICS:
            study[topic]["revision"] = revision(archive)
        for q in bank:
            if q["type"] == "diagnostic" and q["parts"][0]["accepted_answer_formats"]["type"] != "manual":
                study[q["topic"]]["extraPractice"].append(diagnostics(q))
        for module in lessons:
            topic, section_id = module["target_topic_id"], module["module_id"]
            checks = [by_id[uid] for uid in module["your_turn_ids"]]
            examples = [by_id[uid] for uid in module["worked_example_ids"]]
            assert all(by_id[uid]["topic"] == topic for uid in module["practice_ids"])
            example = next((q for q in examples if plot_names(q)), examples[0])
            check = checks[0]
            optional = module["interactive_id"] == "variable-force"
            lab = {"kind": "generalMotionLab", "id": section_id + "-explorer", "lab": module["interactive_id"]}
            study_module(archive, module, example, [check], study[topic], asset_folder=FOLDER, optional=optional,
                         labs=[lab], answer_field=partial(motion_field, check), read_svg=motion_svg,
                         solution_caption="Motion graph for the worked example")
            for uid in module["practice_ids"]:
                q = by_id[uid]
                if q["type"] != "diagnostic" or q["parts"][0]["accepted_answer_formats"]["type"] != "manual":
                    continue
                study[topic]["sections"][-1]["blocks"].append({
                    "kind": "further", "title": "Prerequisite self-check",
                    "html": statement(q) + ordered(q["parts"], "solution") + ordered(q["parts"], "correct_answer")})
            if optional:
                continue
            for q in select(module, by_id, check["id"], seen):
                uid = q["id"]
                assert uid not in seen_ids and uid.startswith("arena9709m1-ch06-")
                seen_ids.add(uid)
                item = convert(q, lesson_keys[topic], "General Motion", answer_field=partial(motion_field, q))
                item["title"] = item["title"].replace("_", " ")
                edition["questions"].append(item)
                placements = [(q["diagram_svg"], "STATEMENT", "Motion graph for the question")] if q.get("diagram_svg") else []
                placements += [(name, "SOLUTION", "Motion graph for the worked solution") for name in plot_names(q)]
                for name, role, caption in placements:
                    asset = question_asset(archive, name, uid, "general-motion-assets", role, caption, motion_svg)
                    edition["assets"].append(asset)
                    key = "prompt_html" if role == "STATEMENT" else "solution_html"
                    item[key] += image_markup("/api/files/" + asset["file_id"], caption, asset["width"], asset["height"])
    assert sum(len(v["extraPractice"]) for v in study.values()) == 15
    assert sum(len(v["sections"]) for v in study.values()) == 12
    write("kinematics-stage12b-general-motion.json", edition)
    write("general-motion-stage12b-study.json", dict(sorted(study.items())))
    print(Counter(q["fields"][0]["type"] if q["fields"] else "written" for q in edition["questions"]),
          Counter(a["role"] for a in edition["assets"]))


if __name__ == "__main__":
    main()
