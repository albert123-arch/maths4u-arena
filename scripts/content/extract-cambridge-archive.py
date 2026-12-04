"""Match Cambridge questions to native-PDF clips. Content and results stay private."""

from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor
from dataclasses import dataclass
import hashlib
import json
from pathlib import Path
import re

import fitz


NUMBER = re.compile(r"^(?:Q\.?\s*)?0*([1-9]\d?)(?:[a-z]|\([a-zivx ]+\))*[.)]?$", re.I)
SERIES = {"m": ("March", r"\b(?:Feb(?:ruary)?\s*[/–-]\s*)?Mar(?:ch)?\b"),
          "s": ("June", r"\b(?:May\s*[/–-]\s*)?Jun(?:e)?\b"),
          "w": ("November", r"\b(?:Oct(?:ober)?\s*[/–-]\s*)?Nov(?:ember)?\b")}
MAX_QUESTIONS = 45


@dataclass
class Page:
    width: float
    height: float
    top: float
    bottom: float
    words: list
    rules: list
    table: tuple | None
    ocr: bool


def pdf_words(page, tessdata, use_ocr=False):
    if use_ocr and tessdata:
        text = page.get_textpage_ocr(language="eng", dpi=145, full=True, tessdata=tessdata)
        return page.get_text("words", textpage=text), True
    return page.get_text("words"), False


def page_data(page, tessdata, force_ocr):
    words, ocr = pdf_words(page, tessdata, force_ocr)
    width, height = page.rect.width, page.rect.height
    if page.rotation:
        words = [(*(fitz.Rect(word[:4]) * page.rotation_matrix), *word[4:]) for word in words]
    footer = [w[1] for w in words if w[1] > height * .88 and
              (w[4].startswith(("©", "UCLES")) or re.match(r"^(?:0580|0606|9231|9709)/", w[4]))]
    bottom = min(height - 18, min(footer, default=height) - 3)
    option_headers = []
    for word in words:
        if word[4].strip(":").casefold() != "question" or word[0] > width * .29:
            continue
        row = [w for w in words if abs(w[1] - word[1]) < 9 and w[0] > word[2]]
        openings = [w for w in row if re.fullmatch(r"(?i)answers?|solutions?", w[4])]
        if openings and any(re.fullmatch(r"(?i)marks?|guidance|comments?", w[4]) for w in row):
            option_headers.append((word[0], word[3], min(w[0] for w in openings)))
    table = min(option_headers, key=lambda h: h[1], default=None)
    rules = []
    for path in page.get_drawings():
        rect = fitz.Rect(path["rect"])
        if page.rotation:
            rect = rect * page.rotation_matrix
        if rect.width > width * .28 and rect.height < 2.2:
            rules.append((rect.x0, rect.y0, rect.x1))
        for item in path["items"]:
            if item[0] == "l":
                a, b = item[1:]
                if page.rotation:
                    a, b = a * page.rotation_matrix, b * page.rotation_matrix
                if abs(a.y-b.y) < .8 and abs(a.x-b.x) > width * .28:
                    rules.append((min(a.x, b.x), a.y, max(a.x, b.x)))
    return Page(width, height, 32, bottom, words, rules, table, ocr)


def front_matches(pdf, key, kind, tessdata):
    syllabus, series, variant = key.split("_")
    code = re.compile(rf"\b{syllabus}\s*[/–-]\s*0*{variant}\b")
    year = re.compile(rf"\b20{series[1:]}\b|/{series[1:]}\b")
    session = re.compile(SERIES[series[0]][1] + rf"|/{series[0]}\s*(?:/[a-z])?/{series[1:]}\b", re.I)
    scheme = re.compile(r"\bMARK\s+SCHEME\b", re.I)

    def matches(raw):
        return bool(code.search(raw) and year.search(raw) and session.search(raw)
                    and bool(scheme.search(raw)) == (kind == "ms"))

    for page in list(pdf)[:3]:
        if matches(page.get_text()):
            return True
    if tessdata:
        page = pdf[0]
        w, _ = pdf_words(page, tessdata, True)
        return matches(" ".join(item[4] for item in w))
    return False


def markers(pages, kind):
    with_headers = kind == "ms" and any(page.table for page in pages)
    markers_by_column = []
    for index, page in enumerate(pages):
        if index == 0 or with_headers and not page.table:
            continue
        top = max(page.top, page.table[1] if page.table else page.top)
        for w in page.words:
            left, y, right, lower, label, *_ = w
            q = NUMBER.fullmatch(label.strip())
            if not q or int(q[1]) > MAX_QUESTIONS or not top <= y < page.bottom:
                continue
            if with_headers:
                header_x, _, answer_x = page.table
                if not header_x - 44 <= left <= min(header_x + 29, answer_x - 8):
                    continue
            elif not 12 <= left <= min(125, page.width*.18):
                continue
            if kind == "qp" and not any(other[0] > right + 4 and abs(other[1] - y) < 5 for other in page.words):
                # A standalone number does occur when the opening object is a large printed diagram.
                if left > 64:
                    continue
            markers_by_column.append((index, y, left, int(q[1]), lower-y))
    return markers_by_column, with_headers


def choose_column(markers_list, with_headers, expected):
    if not markers_list:
        return []
    columns = [None] if with_headers else list({round(mark[2] / 4) * 4 for mark in markers_list})
    best = (None, [])
    for column in columns:
        eligible = sorted(mark for mark in markers_list if column is None or abs(column-mark[2]) <= 7)
        ordered = []
        active = 0
        for marker in eligible:
            number = marker[3]
            if number == active + 1:
                ordered.append(marker)
                active = number
            elif number == active and (not ordered or marker[0] != ordered[-1][0] or marker[1] > ordered[-1][1]+8):
                ordered.append(marker)
        coverage = sum(1 for number in expected if number <= active) if expected else active
        # The question-number gutter is normally the leftmost column with a complete sequence.
        score = (coverage, active, -abs((column or 50) - 50), -len(ordered))
        if best[0] is None or score > best[0]:
            best = (score, ordered)
    return best[1]


def make_clips(pages, ordered, kind):
    clips = defaultdict(list)
    if not ordered:
        return clips
    starts = [entry for i, entry in enumerate(ordered) if i == 0 or entry[3] != ordered[i-1][3]]
    for index, (start, anchor, _, number, _) in enumerate(starts):
        next_start, next_anchor = starts[index+1][:2] if index+1 < len(starts) else (len(pages), None)
        last_label_page = max(entry[0] for entry in ordered if entry[3] == number)
        stop = min(next_start+1, len(pages)) if index+1 < len(starts) else min(last_label_page+2, len(pages))
        for page_no in range(start, stop):
            page = pages[page_no]
            if not page.words:
                continue
            if page_no > last_label_page and page_no != next_start and not page.table:
                # Retain continuation pages in a question paper between two numbered anchors.
                if kind == "ms" or index+1 == len(starts):
                    continue
            left = max(5.0, page.width*.025)
            right = page.width-left
            top = max(page.top, page.table[1] + 1 if page.table else page.top)
            bottom = page.bottom
            if page_no == start:
                top = max(top, anchor-4)
                if kind == "ms":
                    row_lines = [line for line in page.rules if anchor-34 <= line[1] <= anchor-1]
                    if row_lines:
                        l, row_y, r = max(row_lines, key=lambda row: row[1])
                        if r-l >= page.width*.55:
                            left, right = max(0, l-.7), min(page.width, r+.7)
                        top = max(page.top, row_y-.75)
            if page_no == next_start and next_anchor is not None:
                bottom = next_anchor-5
                if kind == "ms":
                    row_lines = [line[1] for line in page.rules if next_anchor-34 <= line[1] <= next_anchor-1]
                    if row_lines:
                        bottom = max(row_lines)+.3
            inside = [w for w in page.words if left <= w[0] <= right and top < (w[1]+w[3])/2 < bottom]
            if bottom-top < 8 or not any(re.search(r"[A-Za-z0-9]", w[4]) for w in inside):
                continue
            if kind == "ms" and page_no != next_start:
                end_of_text = max(w[3] for w in inside)
                lower_rules = [line[1] for line in page.rules if end_of_text <= line[1] < bottom]
                if lower_rules:
                    bottom = min(bottom, min(lower_rules)+1)
            clips[number].append({"page": page_no+1, "x": round(left, 3), "y": round(top, 3), "width": round(right-left, 3), "height": round(bottom-top, 3)})
    return clips


def extract(path, key, kind, expected, tessdata):
    with fitz.open(path) as pdf:
        if not pdf.is_pdf or pdf.needs_pass or not 1 <= len(pdf) <= 100 or pdf.embfile_count():
            raise ValueError("unsupported PDF container")
        if not front_matches(pdf, key, kind, tessdata):
            raise ValueError("paper reference could not be confirmed on the cover")
        pages = [page_data(page, tessdata, False) for page in pdf]
        candidates, tabled = markers(pages, kind)
        ordered = choose_column(candidates, tabled, expected)
        found = {marker[3] for marker in ordered}
        wants_ocr = not found or bool(expected - found)
        if tessdata and wants_ocr:
            # OCR only pages with a broken or missing text layer on the first retry.
            for page_no, page in enumerate(pdf):
                words = pages[page_no].words
                useful = sum(bool(re.search(r"[A-Za-z0-9]", w[4])) for w in words)
                needs_question_ocr = kind == "qp" and (useful < 55 or len(expected - found) >= 3)
                if page_no > 0 and (useful < 20 or (words and useful * 3 < len(words)) or needs_question_ocr):
                    pages[page_no] = page_data(page, tessdata, True)
            candidates, tabled = markers(pages, kind)
            ordered = choose_column(candidates, tabled, expected)
        clips = make_clips(pages, ordered, kind)
        maximum = re.search(r"(?:MAXIMUM MARK|Maximum Mark|TOTAL MARK|total mark for this paper is)\s*:?\s*(\d{2,3})", pdf[0].get_text(), re.I)
        marks = {}
        if kind == "qp" and maximum:
            for q, excerpts in clips.items():
                raw = []
                for c in excerpts:
                    p = pages[c["page"]-1]
                    raw.extend(w[4] for w in p.words if c["y"] < w[1] < c["y"]+c["height"] and w[0] > p.width*.83)
                marks[q] = sum(int(n) for n in re.findall(r"\[(\d{1,2})\]", "".join(raw)))
            if sum(marks.values()) != int(maximum[1]) or not all(marks.values()):
                marks = {}
        return {"clips": clips, "marks": marks, "ocr_pages": sum(page.ocr for page in pages), "table_headers": sum(page.table is not None for page in pages)}


def process(item):
    key, docs, established, tessdata = item
    expected = {int(q['number']) for q in established if q['number'].isdigit()}
    report = {"key": key, "errors": {}, "existing": [], "new": [], "documents": {}}
    parsed = {}
    for kind in ("ms", "qp"):
        path = docs.get(kind)
        if not path or kind == "qp" and established and set(parsed.get("ms", {}).get("clips", {})) <= expected:
            continue
        try:
            target = expected if kind == "ms" else set(parsed.get("ms", {}).get("clips", {})) | expected
            result = extract(path, key, kind, target, tessdata)
            parsed[kind] = result
            report["documents"][kind] = {"path": path, "sha256": hashlib.sha256(Path(path).read_bytes()).hexdigest(),
                                          "ocr_pages": result["ocr_pages"]}
        except (ValueError, RuntimeError, OSError) as error:
            report["errors"][kind] = str(error)
    scheme = parsed.get("ms", {}).get("clips", {})
    question = parsed.get("qp", {}).get("clips", {})
    for q in established:
        if not q["number"].isdigit():
            continue
        clips = scheme.get(int(q["number"]))
        if clips:
            report["existing"].append({**q, "clips": clips})
    if question and set(question) == set(scheme) and len(question) >= 4 and expected <= set(question):
        report["new"] = [{"number": str(q), "marks": parsed["qp"]["marks"].get(q), "question": question[q], "ms": scheme[q]}
                         for q in sorted(set(question) - expected)]
    elif not established:
        report["errors"].setdefault("pair", f"printed question sequences disagree (QP {len(question)}, MS {len(scheme)})")
    return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--index", type=Path, required=True)
    parser.add_argument("--downloads", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--tessdata", type=Path)
    parser.add_argument("--workers", type=int, default=4)
    parser.add_argument("--limit", type=int)
    parser.add_argument("--paper", action="append", default=[])
    args = parser.parse_args()
    index = json.loads(args.index.read_text(encoding="utf-8"))
    extra = json.loads(args.downloads.read_text(encoding="utf-8"))
    docs = index["documents"]
    for row in extra["downloads"]:
        docs.setdefault(row["key"], {}).setdefault(row["kind"], row["path"])
    known = defaultdict(list)
    for row in index["questions"]:
        for p in row["placements"]:
            known[p["key"]].append({"id": row["id"], "paperId": p["paperId"], "number": p["number"]})
    all_keys = set(known) | {k for k, d in docs.items() if len(d) == 2}
    selected = sorted(all_keys, key=lambda k: (not k[5:8].endswith("26"), k))
    if args.paper:
        selected = [k for k in selected if k in args.paper]
    if args.limit:
        selected = selected[:args.limit]
    jobs = [(key, docs.get(key, {}), known[key],
             str(args.tessdata.resolve()) if args.tessdata else None) for key in selected]
    totals = Counter()
    with ProcessPoolExecutor(max_workers=max(1, min(8, args.workers))) as executor, args.output.open("w", encoding="utf-8") as output:
        for result in executor.map(process, jobs, chunksize=2):
            output.write(json.dumps(result, ensure_ascii=False) + "\n")
            totals["papers"] += 1
            totals["existing_matches"] += len(result["existing"])
            totals["new_papers"] += bool(result["new"])
            totals["new_questions"] += len(result["new"])
            totals["held_papers"] += bool(result["errors"])
            if totals["papers"] % 100 == 0:
                output.flush()
                print(json.dumps(dict(totals)), flush=True)
    print(json.dumps(dict(totals)), flush=True)


if __name__ == "__main__":
    main()
