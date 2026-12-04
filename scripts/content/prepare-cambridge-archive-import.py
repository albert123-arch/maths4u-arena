"""Build additive, guarded SQL batches for one private Arena archive database."""

import argparse
import base64
from collections import Counter, defaultdict
import gzip
import hashlib
import json
from pathlib import Path
import re


MIGRATION = "20261204220000_archive_paper_documents"
SESSION = {"m": "March", "s": "June", "w": "November"}
CAMBRIDGE = {"0580": "cambridge-igcse-mathematics-0580", "0606": "cambridge-igcse-additional-mathematics-0606",
             "9231": "cambridge-international-as-and-a-level-mathematics-further-9231", "9709": "cambridge-international-as-and-a-level-mathematics-9709"}
TABLES = {
    "papers": ("ExamArchivePaper", ["id", "syllabus", "year", "session", "paperCode", "officialUrl"]),
    "questions": ("ExamArchiveQuestion", ["id", "syllabus", "marks"]),
    "placements": ("ExamArchivePaperQuestion", ["paperId", "number", "questionId"]),
    "sources": ("ExamArchiveSource", ["sourceKey", "questionId", "printedPart", "references"]),
    "content": ("ExamArchiveInternalContent", ["questionId", "statementHtml", "images", "solutionImages", "markSchemes", "statementExcerpt", "markSchemeExcerpt", "solutionHtml"]),
    "documents": ("ExamArchivePaperDocument", ["paperId", "kind", "name", "sha256", "size", "bytes"]),
}
KEYS = {
    "papers": ("id",), "questions": ("id",), "placements": ("paperId", "number"), "sources": ("sourceKey",),
    "content": ("questionId",), "documents": ("paperId", "kind"),
}


def compact(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))


def stable(prefix, *values):
    return prefix + "_" + hashlib.sha256(compact(values).encode("utf-8")).hexdigest()[:32]


def sql(value):
    if value is None:
        return "NULL"
    if isinstance(value, int):
        return str(value)
    if isinstance(value, bytes):
        return "FROM_BASE64('" + base64.b64encode(value).decode("ascii") + "')"
    if not isinstance(value, str):
        raise TypeError("Unexpected value in archive import")
    if not value:
        return "''"
    return "CONVERT(X'" + value.encode("utf-8").hex() + "' USING utf8mb4)"


def quoted(fields):
    return ",".join(f"`{name}`" for name in fields)


def payload(table, fields, rows):
    for i in range(0, len(rows), 150 if table != "ca_documents" else 1):
        chunk = rows[i:i+(150 if table != "ca_documents" else 1)]
        values = ",\n".join("(" + ",".join(map(sql, row)) + ")" for row in chunk)
        yield f"INSERT INTO `{table}` ({quoted(fields)}) VALUES\n{values};\n"


def pointer(paper_id, clips):
    if not 1 <= len(clips) <= 32:
        raise ValueError("Invalid archive clip count")
    for clip in clips:
        if set(clip) != {"page", "x", "y", "width", "height"} or not 1 <= clip['page'] <= 100:
            raise ValueError("Unexpected clip format")
        if any(not 0 <= clip[c] <= 1500 for c in ("x", "y")) or any(not 1 <= clip[c] <= 1500 for c in ("width", "height")):
            raise ValueError("Clip dimensions outside supported range")
    return compact({"paperId": paper_id, "clips": clips})


def plans(source, extracted, certain, images, statement_only):
    existing = {(p["syllabus"], p["year"], p["session"], p["paperCode"]): p["id"] for p in source["papers"]}
    occupied = {(p["id"], p["number"]): p["questionId"] for p in source["papers"]}
    primary = {row['questionId']: row['references'][0] for row in reversed(source["source"]) if row['references']}
    matching = defaultdict(list)
    for result in extracted:
        for row in result['existing']:
            matching[row["id"]].append((result["key"], row))
    by_paper = defaultdict(list)
    for q_id, choices in matching.items():
        p = primary.get(q_id)
        preferred = []
        if p:
            series = next((tag for tag, name in SESSION.items() if p["session"] == name), "")
            key = f'{p["syllabus"]}_{series}{p["year"] % 100:02}_{p["paperCode"]}'
            preferred = [candidate for candidate in choices if candidate[0] == key]
        if len(preferred) == 1 or len(choices) == 1:
            key, row = (preferred or choices)[0]
            by_paper[key].append(row)

    for result in extracted:
        key = result['key']
        syllabus, series, code = key.split("_")
        candidates = result["new"] if certain is None or key in certain else []
        digitized = by_paper[key]
        has_pair = {"ms", "qp"} <= result['documents'].keys()
        has_statement = "qp" in result['documents'] and (has_pair or key in statement_only)
        if not candidates and not digitized and not has_statement:
            continue
        if candidates and not has_statement:
            raise ValueError(f"New questions require a verified source paper: {key}")
        short_year = int(series[1:])
        session, year = SESSION[series[0]], (2000 if short_year < 90 else 1900) + short_year
        paper_id = existing.get((syllabus, year, session, code), stable("exam_paper", syllabus, year, session, code))
        data = {category: [] for category in TABLES}
        official = "https://www.cambridgeinternational.org/programmes-and-qualifications/" + CAMBRIDGE[syllabus] + "/past-papers/"
        data['papers'].append([paper_id, syllabus, year, session, code, official])
        for row in candidates:
            number = row['number']
            if (paper_id, number) in occupied:
                raise ValueError("An imported paper question is already placed")
            qid = stable("exam_question", paper_id + ":" + number)
            data['questions'].append([qid, syllabus, row['marks']])
            data['placements'].append([paper_id, number, qid])
            ref = {"syllabus": syllabus, "year": year, "session": session, "paperCode": code, "number": number,
                   "printed": number, "printedPart": None, "marks": row['marks'], "paperGroup": None}
            data['sources'].append([f"cambridge:pdf:{key}:{number}", qid, None, compact([ref])])
            if has_pair and not row.get('ms'):
                raise ValueError(f"Missing question marks excerpt for {key} question {number}")
            scheme = pointer(paper_id, row['ms']) if has_pair else None
            data['content'].append([qid, "", "[]", "[]", "[]", pointer(paper_id, row['question']), scheme, row.get('solution_html')])
        for row in digitized:
            if row['paperId'] != paper_id or occupied.get((paper_id, row['number'])) != row['id']:
                raise ValueError("The source clip does not match the existing archive placement")
        additions = [[row['id'], paper_id, row['number'], pointer(paper_id, row['clips'])] for row in digitized]
        files = ([("ms", "mark-scheme")] if has_pair or digitized else []) + ([("qp", "question")] if has_statement else [])
        raw_bytes = 0
        for kind, target_kind in files:
            source_file = result['documents'][kind]
            path = Path(source_file['path'])
            data['documents'].append([paper_id, target_kind, f"{syllabus}_{series}_{kind}_{code}.pdf", source_file['sha256'], path.stat().st_size, path])
            raw_bytes += path.stat().st_size
        yield {"key": key, "size": raw_bytes, "data": data, "additions": additions}

    digitized_ids = {row['id'] for group in by_paper.values() for row in group}
    placements = {}
    for paper in source['papers']:
        placements.setdefault(paper['questionId'], paper)
    by_programme = defaultdict(list)
    for q in source['questions']:
        qid = q['id']
        if qid in digitized_ids or qid not in images or qid not in placements:
            continue
        layer = images[qid]
        expected = {asset['href'] for asset in q['markSchemes']}
        if set(asset['href'] for asset in layer['images']) != expected:
            raise ValueError('OCR does not match the archived image references')
        location = placements[qid]
        by_programme[q['syllabus']].append([qid, location['id'], location['number'], compact(layer)])
    for syllabus, additions in by_programme.items():
        yield {'key': syllabus+'_ocr', 'size': sum(len(row[-1].encode('utf8')) for row in additions),
               'data': {category: [] for category in TABLES}, 'additions': additions}


def conditions(name, aliases):
    return " AND ".join(f"{aliases[0]}.`{field}`={aliases[1]}.`{field}`" for field in KEYS[name])


def package(database, chunk, output, number):
    sections = {category: [] for category in TABLES}
    edits = []
    for paper in chunk:
        for key, value in paper['data'].items():
            sections[key].extend(value)
        edits.extend(paper['additions'])
    for doc in sections['documents']:
        pdf = doc[-1].read_bytes()
        if len(pdf) != doc[4] or len(pdf) > 16_000_000 or not pdf.startswith(b"%PDF-") or hashlib.sha256(pdf).hexdigest() != doc[3]:
            raise ValueError("PDF changed after matching")
        doc[-1] = pdf
    allowed = ",".join(sql(table) for table, _ in TABLES.values())
    table_creation = "".join(f"CREATE TEMPORARY TABLE `ca_{key}` LIKE `{table}`;\n" for key,(table,_) in TABLES.items())
    table_creation += "CREATE TEMPORARY TABLE ca_edits(questionId VARCHAR(191) PRIMARY KEY,paperId VARCHAR(191) NOT NULL,number VARCHAR(40) NOT NULL,markSchemeExcerpt JSON NOT NULL);\n"
    guards = [
        f"DATABASE()={sql(database)}",
        f"(SELECT COUNT(*) FROM information_schema.tables WHERE table_schema=DATABASE() AND table_name IN ({allowed}) AND engine='InnoDB')={len(TABLES)}",
        f"(SELECT COUNT(*) FROM _prisma_migrations WHERE migration_name='{MIGRATION}' AND finished_at IS NOT NULL AND rolled_back_at IS NULL)=1",
        "NOT EXISTS(SELECT 1 FROM ca_papers d JOIN ExamArchivePaper p ON p.syllabus=d.syllabus AND p.year=d.year AND p.session=d.session AND p.paperCode=d.paperCode WHERE d.id<>p.id)",
        "NOT EXISTS(SELECT 1 FROM ca_papers d JOIN ExamArchivePaper p ON p.id=d.id WHERE NOT (p.syllabus=d.syllabus AND p.year=d.year AND p.session=d.session AND p.paperCode=d.paperCode))",
        "NOT EXISTS(SELECT 1 FROM ca_questions d JOIN ExamArchiveQuestion q ON q.id=d.id WHERE q.syllabus<>d.syllabus OR NOT (q.marks<=>d.marks))",
        "NOT EXISTS(SELECT 1 FROM ca_placements d JOIN ExamArchivePaperQuestion q ON q.paperId=d.paperId AND q.number=d.number WHERE q.questionId<>d.questionId)",
        "NOT EXISTS(SELECT 1 FROM ca_sources d JOIN ExamArchiveSource s ON s.sourceKey=d.sourceKey WHERE s.questionId<>d.questionId)",
        "NOT EXISTS(SELECT 1 FROM ca_edits e LEFT JOIN ExamArchivePaperQuestion p ON p.paperId=e.paperId AND p.number=e.number AND p.questionId=e.questionId WHERE p.questionId IS NULL)",
        "NOT EXISTS(SELECT 1 FROM ca_edits e LEFT JOIN ExamArchiveInternalContent c ON c.questionId=e.questionId WHERE c.questionId IS NULL OR (c.markSchemeExcerpt IS NOT NULL AND BINARY c.markSchemeExcerpt<>BINARY e.markSchemeExcerpt))",
        "NOT EXISTS(SELECT 1 FROM ca_content d JOIN ExamArchiveInternalContent c ON c.questionId=d.questionId WHERE NOT (BINARY c.statementExcerpt<=>BINARY d.statementExcerpt) OR NOT (BINARY c.markSchemeExcerpt<=>BINARY d.markSchemeExcerpt) OR NOT (BINARY c.solutionHtml<=>BINARY d.solutionHtml))",
        "NOT EXISTS(SELECT 1 FROM ca_documents d WHERE OCTET_LENGTH(d.bytes)<>d.size OR SHA2(d.bytes,256)<>d.sha256)",
        "NOT EXISTS(SELECT 1 FROM ca_documents d JOIN ExamArchivePaperDocument p ON p.paperId=d.paperId AND p.kind=d.kind WHERE p.sha256<>d.sha256 OR p.size<>d.size)",
    ]
    guards.extend(f"(SELECT COUNT(*) FROM ca_{key})={len(sections[key])}" for key in TABLES)
    guards.append(f"(SELECT COUNT(*) FROM ca_edits)={len(edits)}")
    header = f"SET @ca_ready=0,@ca_committed=0,@ca_added=0,@ca_digitized=0;\n{table_creation}"
    start = "START TRANSACTION;\nSET @ca_ready=" + "\n AND ".join(guards) + ";\n"
    changes = []
    verified = []
    for key, (table, fields) in TABLES.items():
        columns = quoted(fields)
        matches = conditions(key, ('o', 'd'))
        changes.append(f"INSERT INTO `{table}` ({columns}) SELECT {','.join(f'd.`{f}`' for f in fields)} FROM `ca_{key}` d "
                       f"WHERE @ca_ready=1 AND NOT EXISTS(SELECT 1 FROM `{table}` o WHERE {matches});")
        if key == 'questions':
            changes.append("SET @ca_added=ROW_COUNT();")
        verified.append(f"NOT EXISTS(SELECT 1 FROM `ca_{key}` d WHERE NOT EXISTS(SELECT 1 FROM `{table}` o WHERE {matches}))")
    changes.append("UPDATE ExamArchiveInternalContent c JOIN ca_edits e ON e.questionId=c.questionId "
                   "SET c.markSchemeExcerpt=e.markSchemeExcerpt WHERE @ca_ready=1 AND c.markSchemeExcerpt IS NULL;")
    changes.append("SET @ca_digitized=ROW_COUNT();")
    verified.extend([
        "NOT EXISTS(SELECT 1 FROM ca_edits e JOIN ExamArchiveInternalContent c ON c.questionId=e.questionId WHERE NOT (BINARY c.markSchemeExcerpt<=>BINARY e.markSchemeExcerpt))",
        "NOT EXISTS(SELECT 1 FROM ca_documents d JOIN ExamArchivePaperDocument o ON o.paperId=d.paperId AND o.kind=d.kind WHERE OCTET_LENGTH(o.bytes)<>d.size OR SHA2(o.bytes,256)<>d.sha256)",
    ])
    changes.extend([
        "SET @ca_committed=(@ca_ready=1 AND " + "\n AND ".join(verified) + ");",
        "SET @ca_end=IF(@ca_committed=1,'COMMIT','ROLLBACK');",
        "PREPARE ca_end FROM @ca_end; EXECUTE ca_end; DEALLOCATE PREPARE ca_end;",
        "SELECT DATABASE() target, @ca_ready ready, @ca_committed committed, @ca_added new_questions, @ca_digitized schemes_added;",
    ])
    name = f"cambridge-archive-{number:03d}.sql.gz"
    with gzip.open(output / name, "wt", encoding="utf-8", compresslevel=5) as file:
        file.write(header)
        for key, (_, fields) in TABLES.items():
            for insert in payload("ca_"+key, fields, sections[key]):
                file.write(insert)
        for insert in payload("ca_edits", ["questionId","paperId","number","markSchemeExcerpt"], edits):
            file.write(insert)
        file.write(start)
        file.write("\n".join(changes))
    return {"file": name, "papers": len(chunk), "new_questions": len(sections['questions']), "old_schemes": len(edits),
            "documents": len(sections['documents']), "bytes": (output/name).stat().st_size}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--archive", type=Path, required=True)
    p.add_argument("--extracted", type=Path, required=True)
    p.add_argument("--out", type=Path, required=True)
    p.add_argument("--database", required=True)
    p.add_argument("--paper", action="append", default=[])
    p.add_argument("--confirmed-papers", type=Path, help="One verified pair code per line. Existing MS matches are independent.")
    p.add_argument("--image-text", type=Path, help="OCR layers linked to the original archived images.")
    p.add_argument("--statement-only", action="append", default=[], help="An explicitly selected verified paper without a scheme.")
    p.add_argument("--batch-mib", type=int, default=22)
    args = p.parse_args()
    if not re.fullmatch(r"u770916388_arena|maths4u_test_[A-Za-z0-9_]+", args.database) or not 1 <= args.batch_mib <= 55:
        raise ValueError("Invalid Arena archive target")
    confirmed = set(args.confirmed_papers.read_text(encoding="utf-8").splitlines()) if args.confirmed_papers else None
    source = json.loads(args.archive.read_text(encoding="utf-8"))
    extracted = [json.loads(line) for line in args.extracted.read_text(encoding="utf-8").splitlines()]
    if args.paper:
        extracted = [result for result in extracted if result['key'] in args.paper]
    args.out.mkdir(parents=True, exist_ok=True)
    chunk, batch_size, receipts = [], 0, []
    totals = defaultdict(Counter)
    images = json.loads(args.image_text.read_text(encoding='utf8'))['proposals'] if args.image_text else {}
    for paper in plans(source, extracted, confirmed, images, set(args.statement_only)):
        if chunk and batch_size + paper['size'] > args.batch_mib*1024*1024:
            receipts.append(package(args.database, chunk, args.out, len(receipts)+1))
            chunk, batch_size = [], 0
        totals[paper['key'][:4]].update({'papers': 1, 'new_questions': len(paper['data']['questions']), 'old_schemes': len(paper['additions'])})
        chunk.append(paper)
        batch_size += paper['size']
    if chunk:
        receipts.append(package(args.database, chunk, args.out, len(receipts)+1))
    summary = {"target": args.database, "syllabuses": totals, "batches": receipts}
    (args.out / "manifest.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")
    print(json.dumps({"syllabuses": totals, "batches": len(receipts), "compressed_mib": round(sum(item['bytes'] for item in receipts)/1024**2, 2)}))


if __name__ == "__main__":
    main()
