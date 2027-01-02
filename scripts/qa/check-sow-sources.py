"""Check the Arena crosswalk against the owner's unmodified Word schemes. No DB or network."""
import csv
import io
import json
import re
import sys
import xml.etree.ElementTree as ET
from collections import defaultdict
from pathlib import Path
from zipfile import ZipFile


def tables(document, nested=False):
    with ZipFile(document) as source:
        xml = ET.fromstring(source.read("word/document.xml"))

    def cell(node):
        return " ".join("".join(t.text or "" for t in node.iterfind(".//{*}t")).split())

    path = ".//{*}tbl" if nested else "./{*}body/{*}tbl"
    return [[[cell(c) for c in row.findall("{*}tc")] for row in table.findall("{*}tr")]
            for table in xml.findall(path)]


def check(folder):
    plan = json.loads(Path("docs/arena-public-lessons-queue.json").read_text(encoding="utf-8"))
    with Path("docs/arena-sow/objectives.tsv").open(encoding="utf-8", newline="") as file:
        entries = list(csv.DictReader(file, delimiter="\t"))
    actual = {(r["Book"], r["Objective"]): r for r in entries}
    if len(actual) != len(entries):
        raise ValueError("Repeated objective within one book")
    refs = defaultdict(list)

    for stage in "789":
        book = "0862.s" + stage
        doc = folder / f"0862 Mathematics Stage {stage} Scheme of Work.docx"
        for i, table in enumerate(tables(doc), 1):
            if i != 2 and not table[0][0].startswith("Learning objectives covered"):
                continue
            for j, row in enumerate(table, 1):
                if re.fullmatch(r"([789][A-Z][a-z]|TWM)\.\d\d", row[0]):
                    refs[book, row[0]].append(f"{i}.{j}")

    ig = tables(next(folder.glob("05800980 Scheme of Work*.docx")))
    for i, table in enumerate(ig[1:], 2):
        # Table 5 starts directly with E2.3. Notes about missing Core codes are not objectives.
        for j, row in enumerate(table, 1):
            if re.match(r"^[CE]\s*\d", row[0]):
                for code in re.findall(r"[CE]\s*\d\.\d+", row[0].split("(note")[0]):
                    refs["0580", code.replace(" ", "")].append(f"{i}.{j}")
    if "conditional probability" not in ig[8][6][2].lower():
        raise ValueError("Recheck the conditional probability activity in table 9")
    refs["0580", "E8.4"].append("9.7*")

    with ZipFile(folder / plan["sources"]["archive9231"]) as archive:
        for key, name in plan["sources"]["documents"].items():
            document = folder / name
            if key.startswith("9231"):
                member, = [f for f in archive.namelist() if Path(f).name == name]
                document = io.BytesIO(archive.read(member))
            # Retain the queue's original table numbering, including nested tables only in 0606.
            data = tables(document, nested=key == "0606")
            book = {"9709-M": "9709.m1", "9709-P6": "9709.s2"}.get(key, key.lower().replace("-", "."))
            units = {q["table"]: q for q in plan["queue"] if q["id"].startswith(key + "/")}
            for i, table in enumerate(data, 1):
                if i == 1 or i == 2 and (key == "0606" or key == "9709-P1" or key.startswith("9231")):
                    continue  # contents and illustrative rows
                if key == "0606" and i not in units and not table[0][0].startswith("Syllabus ref"):
                    continue
                for j, row in enumerate(table, 1):
                    if len(row) < 2 or not row[0] or re.match(
                        r"^(Syllabus|Syllbus|Learning objectives|Subject content|Whole unit)", row[0], re.I
                    ):
                        continue
                    unit = units[i]
                    expected = unit["id"].split("/")[1]
                    code = row[0] if key == "0606" else f"{expected}-r{j}"
                    if j not in unit["rows"] or key == "0606" and code.split(".")[0] != expected:
                        raise ValueError((book, i, j, "Check source row"))
                    refs[book, code].append(f"{i}.{j}")
                    if "lessons" in unit:
                        sections = [l["section"] for l in unit["lessons"] if j in l["rows"]]
                        if sections != actual[book, code]["Sections"].split(","):
                            raise ValueError((book, code, "Section list differs from queue"))

    if refs.keys() != actual.keys():
        raise ValueError(("Source inventory differs", sorted(refs.keys() ^ actual.keys())))
    for key, cells in refs.items():
        if actual[key]["Table.row"] != ",".join(cells):
            raise ValueError((key, "Source location changed", cells))
    print(f"Checked {len(refs)} source references in {len({k[0] for k in refs})} books")


if __name__ == "__main__":
    check(Path(sys.argv[1]))
