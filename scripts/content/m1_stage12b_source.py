"""Shared adapters for independently authored 9709 Mechanics packages."""
from pathlib import Path, PurePosixPath
import hashlib
import html
import re
import stat
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[2]
CONTENT = ROOT / "content/original/9709-m1"
UNITS = {r"\mathrm{m\,s^{-1}}": "m/s", r"\mathrm{m\,s^{-2}}": "m/s²", "degrees": "°"}
DIFFICULTY = {"Foundation": 1, "Core": 2, "Exam Standard": 3, "Advanced": 4}


def sha(data):
    return hashlib.sha256(data).hexdigest()


def markup(value):
    return re.sub(r"\$\$([\s\S]+?)\$\$|(?<!\$)\$([^$\n]+)\$(?!\$)",
                  lambda m: r"\[" + m[1] + r"\]" if m[1] is not None else r"\(" + m[2] + r"\)",
                  html.escape(value, quote=False))


def paragraphs(value):
    return "".join(f"<p>{markup(p.strip())}</p>" for p in value.split("\n\n") if p.strip())


def ordered(parts, key):
    return '<ol class="parts" type="a">' + "".join(f"<li>{paragraphs(p[key])}</li>" for p in parts) + "</ol>"


def statement(question):
    parts = question["parts"]
    if len(parts) == 1 and parts[0]["question"] == question["question"]:
        return paragraphs(question["question"])
    if len(parts) == 1:
        return paragraphs(question["question"]) + paragraphs(parts[0]["question"])
    return paragraphs(question["question"]) + ordered(parts, "question")


def fields_for_part(answer_field, part):
    fields = answer_field(part)
    return fields if isinstance(fields, list) else [fields]


def field(part):
    contract = part["accepted_answer_formats"]
    if contract["type"] == "mcq":
        options = {opt["id"]: markup(opt["text"]) for opt in part["options"]}
        chosen = contract.get("option_id", contract.get("correct_option", contract.get("correct_option_id")))
        declared = contract.get("text", contract.get("accepted_text", part["correct_answer"]))
        assert len(options) == len(part["options"]) and chosen in options and (declared == chosen or options[chosen] == markup(declared))
        return {"key": "answer", "type": "choice", "label": "Answer", "expected": chosen, "options": options}
    if contract["type"] == "interval":
        assert contract["endpoint_rounding"] == "exact_or_rounds_to_3sf"
        unit = contract["units"]

        def bound(expected):
            return {"kind": "scalar", "expected": expected, "precision": "3sf", "unit": unit}

        intervals = [{"kind": "interval", "variable": contract["variable"], "lower": bound(item["lower"]),
                      "upper": bound(item["upper"] or "inf"), "lowerInclusive": item["lower_closed"],
                      "upperInclusive": item["upper_closed"]} for item in contract["intervals"]]
        assert all(item["upper"]["expected"] != "inf" or not item["upperInclusive"] for item in intervals)
        expected = " ∪ ".join(("[" if item["lowerInclusive"] else "(") + item["lower"]["expected"] + ", " +
                               item["upper"]["expected"] + ("]" if item["upperInclusive"] else ")") for item in intervals)
        return {"key": "answer", "type": "number", "label": f"Range of {contract['variable']} ({unit})" if unit else "Range",
                "expected": expected, "mechanics": intervals[0] if len(intervals) == 1 else {"kind": "intervalUnion", "intervals": intervals}}
    assert contract["type"] == "numeric"
    unit = UNITS.get(contract["units"], contract["units"])
    precision = {"nearest_0.1_degree": "1dp", "exact_or_rounds_to_1dp": "1dp", "exact_or_rounds_to_3sf": "3sf"}[contract["rounding"]]
    expected = contract["exact"]
    return {"key": "answer", "type": "number", "label": f"Answer ({unit})" if unit else "Answer",
            "expected": expected, "mechanics": {"kind": "scalar", "expected": expected, "precision": precision, "unit": unit}}


def rule(mark):
    code = mark["code"]
    result = {"code": code, "marks": int(re.fullmatch(r"[MAB](\d+)(?:FT)?", code)[1]),
              "description_html": paragraphs(mark["criterion"])}
    guidance = [mark.get("depends_on"), mark.get("follow_through")]
    if any(guidance):
        result["guidance_html"] = "".join(paragraphs(item) for item in guidance if item)
    return result


def convert(question, lesson, source="Forces", *, answer_field=field):
    parts = question["parts"]
    written = question["type"] in {"exam", "proof", "advanced"}
    if written:
        marks = question["marks"]
        marking = [{"label": chr(97 + i), "marking_criteria": [rule(m) for m in part["mark_scheme"]]}
                   for i, part in enumerate(parts)]
        answer, solution, hint = (ordered(parts, key) for key in ("correct_answer", "solution", "hint"))
        fields = []
    else:
        [part] = parts
        fields = fields_for_part(answer_field, part)
        marks = len(fields)
        marking = [{"label": chr(97 + i), "marking_criteria": [{"code": "B1", "marks": 1,
                    "description_html": paragraphs(f"Give the correct value for {f['label']}.") if marks > 1
                    else "<p>Give the correct answer.</p>"}]} for i, f in enumerate(fields)]
        answer, solution, hint = (paragraphs(part[key]) for key in ("correct_answer", "solution", "hint"))
        if fields[0]["type"] == "choice" and fields[0]["expected"] == part["correct_answer"]:
            answer = "<p>" + fields[0]["options"][fields[0]["expected"]] + "</p>"
    return {"id": question["id"], "family_uid": question["id"], "lesson": lesson,
            "title": "Written problem" if written else question["skill_tags"][0].capitalize(),
            "collection": "exam" if written else "short", "prompt_html": statement(question),
            "answer_html": answer, "solution_html": solution, "hint_html": hint, "marks": marks,
            "parts": marking, "difficulty": DIFFICULTY[question["difficulty"]], "fields": fields,
            "verification": f"Pinned original {source} source. Stage 12B provenance, mathematics and rendering checks."}


def normal_stem(value):
    value = html.unescape(re.sub(r"<[^>]*>", " ", value)).lower().replace("−", "-")
    value = re.sub(r"\\(?:mathrm|text|left|right|displaystyle|quad)\b|\\[(),;]", "", value)
    return re.sub(r"[{}$\s]", "", value).strip(".")


def split_package_solution(path):
    assert re.fullmatch(r"\.\./shared/svg/[-a-zA-Z0-9_]+_solution\.svg", path), path
    return PurePosixPath(path).relative_to("..").as_posix()


def select_representatives(module, by_id, formative, seen):
    order = {"mcq": 0, "short": 1, "exam": 2, "proof": 3, "advanced": 4}
    items = [by_id[uid] for uid in module["practice_ids"] if uid not in formative and by_id[uid]["type"] in order]
    families = set()
    for q in sorted(items, key=lambda q: (order[q["type"]], not q.get("solution_illustration"))):
        kind = q["type"]
        family = (kind if kind in {"mcq", "short"} else "written", q["id"] if kind == "mcq" else q["model_family"])
        stem = normal_stem(statement(q))
        if q["optional"] or family in families or stem in seen:
            continue
        families.add(family)
        seen.add(stem)
        yield q


def svg(archive, name):
    assert re.fullmatch(r"(?:shared/)?svg/[a-zA-Z0-9_-]+\.svg", name)
    data = archive.read(name)
    root = ET.fromstring(data)
    for node in root.iter():
        assert node.tag.rsplit("}", 1)[-1] in {"svg", "title", "desc", "rect", "path", "line", "circle",
                                                "g", "text", "polyline", "polygon", "defs", "marker", "ellipse", "tspan"}, name
        for key, value in node.attrib.items():
            assert not key.rsplit("}", 1)[-1].lower().startswith(("on", "href")), name
            assert "url(" not in value or re.fullmatch(r"url\(#[a-zA-Z0-9_-]+\)", value), name
    _, _, width, height = map(int, root.attrib["viewBox"].split())
    return data, root, width, height


def study_figure(archive, name, title, asset_folder, read_svg=svg):
    data, root, width, height = read_svg(archive, name)
    path = ROOT / "public/assets/study/9709" / asset_folder / PurePosixPath(name).name
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
    alt = root.findtext("{http://www.w3.org/2000/svg}desc") or root.get("aria-label") or title
    return {"src": "/" + path.relative_to(ROOT / "public").as_posix(), "alt": alt,
            "caption": paragraphs(title), "width": width, "height": height}


def question_asset(archive, name, uid, asset_folder, role, caption, read_svg=svg):
    data, _, width, height = read_svg(archive, name)
    digest = sha(data)
    path = CONTENT / asset_folder / (digest + ".svg")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
    return {"question_uid": uid, "file_id": "pkg_" + digest, "path": path.relative_to(ROOT).as_posix(),
            "sha256": digest, "size": len(data), "width": width, "height": height, "mime": "image/svg+xml",
            "role": role, "caption": caption}


def solution_asset(archive, name, uid, asset_folder="forces-assets"):
    return question_asset(archive, name, uid, asset_folder, "SOLUTION", "Free-body diagram for the worked solution")


def image_markup(src, alt, width, height):
    return f'<p><img src="{src}" alt="{html.escape(alt, quote=True)}" width="{width}" height="{height}"></p>'


def study_module(archive, module, worked, checks, study, *, asset_folder="stage12b-forces", optional=False, labs=None,
                 answer_field=field, read_svg=svg, solution_caption="Worked free-body diagram"):
    section_id = module["module_id"]
    example_index = len(study["examples"])
    steps = []
    for i, part in enumerate(worked["parts"]):
        tag = f"({chr(97 + i)}) " if len(worked["parts"]) > 1 else ""
        step = paragraphs(tag + part["solution"])
        if part.get("solution_svg"):
            figure = study_figure(archive, part["solution_svg"], solution_caption, asset_folder, read_svg)
            step += image_markup(figure["src"], figure["alt"], figure["width"], figure["height"])
        steps.append(step)
    question = statement(worked)
    if worked.get("diagram_svg"):
        figure = study_figure(archive, worked["diagram_svg"], "Diagram for the worked example", asset_folder, read_svg)
        question += image_markup(figure["src"], figure["alt"], figure["width"], figure["height"])
    study["examples"].append({"title": module["title"], "question": question, "solution": steps})
    figure_blocks = [{"kind": "key", "html": paragraphs(module["key_ideas"]),
                      "figure": study_figure(archive, name, module["title"], asset_folder, read_svg)} if index == 0 else
                     {"kind": "figure", "figure": study_figure(archive, name, module["title"], asset_folder, read_svg)}
                     for index, name in enumerate(module["illustrations"])]
    if not figure_blocks:
        figure_blocks = [{"kind": "key", "html": paragraphs(module["key_ideas"])}]
    prompt = module["stop_and_think"]
    formative = []
    for check in checks:
        [part] = check["parts"]
        formative.append({"kind": "check", "id": check["id"], "prompt": statement(check), "fields": fields_for_part(answer_field, part),
                          "hint": paragraphs(part["hint"]), "solution": paragraphs(part["solution"])})
    if labs is None:
        labs = [{"kind": "forceLab", "id": section_id + "-explorer", "lab": module["interactive_id"]}]
    blocks = [*figure_blocks, {"kind": "text", "html": paragraphs(module["explanation"])},
              *labs,
              {"kind": "example", "index": example_index}, *formative,
              {"kind": "further", "title": "Stop and think · " + prompt["question"], "html": paragraphs(prompt["feedback"])},
              {"kind": "mistake", "html": paragraphs(module["common_mistakes"])},
              {"kind": "tip", "html": paragraphs(module["exam_tips"])},
              {"kind": "text", "html": paragraphs(module["summary"])}]
    study["sections"].append({"id": section_id, "title": module["title"], "label": module["title"], "minutes": 8,
                              "level": "extension" if optional else "core", "intro": paragraphs(module["learning_objectives"]),
                              "blocks": blocks, **({"requirementStatus": "optional"} if optional else {})})


def load_sources(archive, batch):
    names = archive.infolist()
    assert len({entry.filename for entry in names}) == len(names)
    for entry in names:
        name = PurePosixPath(entry.filename)
        assert not name.is_absolute() and ".." not in name.parts and not re.search(r"[:\\]", entry.filename)
        assert not stat.S_ISLNK(entry.external_attr >> 16)
        assert name.suffix in {".json", ".md", ".svg", ".png", ".pdf", ".js", ".html", ".py", ".cjs", ".txt"}
    for bank in batch["questionBankFiles"]:
        assert sha(archive.read(bank["path"])) == bank["sha256"]
