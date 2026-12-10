"""Map the pinned Forces archive to the existing 9709 Mechanics lessons."""
from collections import defaultdict
from pathlib import Path, PurePosixPath
from zipfile import ZipFile
import hashlib
import html
import json
import re
import stat
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[2]
CONTENT = ROOT / "content/original/9709-m1"
ASSETS = "assets/study/9709/stage12b-forces"
TOPICS = {
    "forces-and-equilibrium": {"force_models", "resolving_forces", "smooth_equilibrium"},
    "newtons-laws": {"resultant", "vertical", "incline"},
}
DIFFICULTY = {"Foundation": 1, "Core": 2, "Exam Standard": 3, "Advanced": 4}
ORIGIN = "Original Maths4U Arena material; not a Cambridge examination question."
UNITS = {r"\mathrm{m\,s^{-1}}": "m/s", r"\mathrm{m\,s^{-2}}": "m/s²", "degrees": "°"}


def sha(data):
    return hashlib.sha256(data).hexdigest()


def markup(value):
    return re.sub(r"\$([^$\n]+)\$", lambda m: r"\(" + m[1] + r"\)", html.escape(value, quote=False))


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


def field(part):
    contract = part["accepted_answer_formats"]
    if contract["type"] == "mcq":
        options = {opt["id"]: markup(opt["text"]) for opt in part["options"]}
        assert options[contract["option_id"]] == markup(contract["text"])
        return {"key": "answer", "type": "choice", "label": "Answer", "expected": contract["option_id"], "options": options}
    assert contract["type"] == "numeric"
    unit = UNITS.get(contract["units"], contract["units"])
    precision = {"nearest_0.1_degree": "1dp", "exact_or_rounds_to_3sf": "3sf"}[contract["rounding"]]
    expected = contract["exact"]
    return {"key": "answer", "type": "number", "label": f"Answer ({unit})" if unit else "Answer",
            "expected": expected, "mechanics": {"kind": "scalar", "expected": expected, "precision": precision, "unit": unit}}


def rule(mark):
    result = {"code": mark["code"], "marks": 1, "description_html": paragraphs(mark["criterion"])}
    guidance = [mark.get("depends_on"), mark.get("follow_through")]
    if any(guidance):
        result["guidance_html"] = "".join(paragraphs(item) for item in guidance if item)
    return result


def convert(question, lesson):
    parts = question["parts"]
    written = question["type"] == "exam"
    if written:
        marks = question["marks"]
        marking = [{"label": chr(97 + i), "marking_criteria": [rule(m) for m in part["mark_scheme"]]}
                   for i, part in enumerate(parts)]
        answer, solution, hint = (ordered(parts, key) for key in ("correct_answer", "solution", "hint"))
        fields = []
    else:
        [part] = parts
        fields = [field(part)]
        marks = 1
        marking = [{"label": "a", "marking_criteria": [{"code": "B1", "marks": 1,
                                                     "description_html": "<p>Give the correct answer.</p>"}]}]
        answer, solution, hint = (paragraphs(part[key]) for key in ("correct_answer", "solution", "hint"))
    return {"id": question["id"], "family_uid": question["id"], "lesson": lesson,
            "title": "Written problem" if written else question["skill_tags"][0].capitalize(),
            "collection": "exam" if written else "short", "prompt_html": statement(question),
            "answer_html": answer, "solution_html": solution, "hint_html": hint, "marks": marks,
            "parts": marking, "difficulty": DIFFICULTY[question["difficulty"]], "fields": fields,
            "verification": "Pinned original Forces source. Stage 12B provenance, mathematics and rendering checks."}


def normal_stem(value):
    value = html.unescape(re.sub(r"<[^>]*>", " ", value)).lower().replace("−", "-")
    value = re.sub(r"\\(?:mathrm|text|left|right|displaystyle|quad)\b|\\[(),;]", "", value)
    return re.sub(r"[{}$\s]", "", value).strip(".")


def svg(archive, name):
    assert re.fullmatch(r"shared/svg/[a-zA-Z0-9_-]+\.svg", name)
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


def study_figure(archive, name, title):
    data, root, width, height = svg(archive, name)
    path = ROOT / "public" / ASSETS / PurePosixPath(name).name
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
    alt = root.findtext("{http://www.w3.org/2000/svg}desc") or root.get("aria-label") or title
    return {"src": "/" + path.relative_to(ROOT / "public").as_posix(), "alt": alt,
            "caption": paragraphs(title), "width": width, "height": height}


def solution_asset(archive, name, uid):
    data, _, width, height = svg(archive, name)
    digest = sha(data)
    path = CONTENT / "forces-assets" / (digest + ".svg")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
    return {"question_uid": uid, "file_id": "pkg_" + digest, "path": path.relative_to(ROOT).as_posix(),
            "sha256": digest, "size": len(data), "width": width, "height": height, "mime": "image/svg+xml",
            "role": "SOLUTION", "caption": "Free-body diagram for the worked solution"}


def study_module(archive, module, worked, checks, study):
    section_id = module["module_id"]
    optional = module["global_module"] == 18
    example_index = len(study["examples"])
    steps = []
    for i, part in enumerate(worked["parts"]):
        tag = f"({chr(97 + i)}) " if len(worked["parts"]) > 1 else ""
        step = paragraphs(tag + part["solution"])
        if part.get("solution_svg"):
            figure = study_figure(archive, part["solution_svg"], "Worked free-body diagram")
            step += f'<p><img src="{figure["src"]}" alt="{html.escape(figure["alt"], quote=True)}" width="{figure["width"]}" height="{figure["height"]}"></p>'
        steps.append(step)
    study["examples"].append({"title": module["title"], "question": statement(worked), "solution": steps})
    figure_blocks = [{"kind": "key", "html": paragraphs(module["key_ideas"]),
                      "figure": study_figure(archive, name, module["title"])} if index == 0 else
                     {"kind": "figure", "figure": study_figure(archive, name, module["title"])}
                     for index, name in enumerate(module["illustrations"])]
    prompt = module["stop_and_think"]
    formative = []
    for check in checks:
        [part] = check["parts"]
        formative.append({"kind": "check", "id": check["id"], "prompt": statement(check), "fields": [field(part)],
                          "hint": paragraphs(part["hint"]), "solution": paragraphs(part["solution"])})
    blocks = [*figure_blocks, {"kind": "text", "html": paragraphs(module["explanation"])},
              {"kind": "forceLab", "id": section_id + "-explorer", "lab": module["interactive_id"]},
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


def main():
    inventory = json.loads((ROOT / "docs/arena-content-import-manifest.json").read_bytes())
    batch = next(b for b in inventory["sourceBatches"] if b["stage"] == "12B" and b["order"] == 2)
    source = Path(inventory["sourceRoot"]) / batch["path"]
    assert sha(source.read_bytes()) == batch["sha256"], "Forces archive changed"
    bases = {key: json.loads((CONTENT / (key + "-v1.json")).read_bytes()) for key in TOPICS}
    editions = {key: {"version": "1.1.0", "preserveAllQuestions": True, "retiredQuestions": [],
                      "practicePool": True, "questions": [], "assets": []} for key in TOPICS}
    route_map = {lesson["id"]: (key, lesson["key"]) for key, base in bases.items()
                 for lesson in base["lessons"] if lesson["key"] in TOPICS[key]}
    study = defaultdict(lambda: {"sections": [], "examples": []})
    seen_stems = {normal_stem(q["prompt_html"]) for base in bases.values() for q in base["questions"]}
    seen_ids = {q["id"] for base in bases.values() for q in base["questions"]}
    with ZipFile(source) as archive:
        load_sources(archive, batch)
        for chapter in (2, 3):
            def read(name):
                return json.loads(archive.read(f"chapter{chapter}/{name}.json"))

            modules, bank, worked = read("lessons"), read("question_bank"), read("worked_examples")
            assert all(q["origin"] == ORIGIN for q in bank + worked)
            by_id = {q["id"]: q for q in bank + worked}
            for module in modules:
                topic = module["target_topic_id"]
                package, lesson = route_map[topic]
                edition = editions[package]
                module["global_module"] = (8 if chapter == 3 else 0) + int(module["module_id"].rsplit("-", 1)[-1])
                first_check = module["your_turn_ids"][0]
                example = by_id[module["worked_example_ids"][0]]
                checks = [by_id[first_check]]
                if module["module_id"] == "arena9709m1-ch03-module-09":
                    checks.append(by_id["arena9709m1-ch03-short-054"])
                study_module(archive, module, example, checks, study[topic])
                # Optional Lami practice stays in its own formative section.
                if module["global_module"] == 18:
                    continue
                families = set()
                for kind, limit in (("mcq", 3), ("short", 3), ("exam", 2)):
                    selected = 0
                    for uid in module["practice_ids"]:
                        question = by_id[uid]
                        family = (kind, question["model_family"])
                        if question["type"] != kind or uid == first_check or family in families:
                            continue
                        assert question["topic"] == topic
                        converted = convert(question, lesson)
                        stem = normal_stem(converted["prompt_html"])
                        if stem in seen_stems:
                            continue
                        assert uid not in seen_ids
                        seen_ids.add(uid)
                        seen_stems.add(stem)
                        families.add(family)
                        edition["questions"].append(converted)
                        for part in question["parts"]:
                            if part.get("solution_svg"):
                                asset = solution_asset(archive, part["solution_svg"], uid)
                                edition["assets"].append(asset)
                                converted["solution_html"] += (f'<p><img src="/api/files/{asset["file_id"]}" '
                                                               f'alt="{asset["caption"]}" width="{asset["width"]}" '
                                                               f'height="{asset["height"]}"></p>')
                        selected += 1
                        if selected == limit:
                            break

    assert set(study) == route_map.keys() and sum(len(v["sections"]) for v in study.values()) == 18
    for key, value in editions.items():
        output = CONTENT / (key + "-stage12b-forces.json")
        output.write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(key, len(value["questions"]), "new tasks", len(value["assets"]), "solution figures")
    (CONTENT / "forces-stage12b-study.json").write_text(json.dumps(study, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
