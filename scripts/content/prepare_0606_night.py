"""Build additive owner-reviewed 0606 learning editions from five SHA-pinned packages.
Run reconcile-0606-night.py first. The generator never executes archive code.
"""
import base64
import csv
import hashlib
import html
import json
import re
from collections import Counter, defaultdict
from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "content/original/0606"
PLAN = (ROOT / "docs/ARENA-NIGHT-COURSES-RU.md").read_text(encoding="utf8")
LOCAL = ROOT / ".local/arena-night"
BASE = Path(r"D:\new_books\my books\addmaths")
sources = json.loads((LOCAL / "0606-manifest.json").read_text(encoding="utf8"))
with (LOCAL / "0606-staging.csv").open(encoding="utf8", newline="") as stream:
    entries = {r["uid"]: r for r in csv.DictReader(stream)}
assert len(entries) == sources["staged"] == 1248
source_files = {hashlib.sha256(p.read_bytes()).hexdigest(): p for p in BASE.glob("*.zip")
                if p.name.startswith(("0606_Chapter11_", "Arena_0606_"))}
examples = defaultdict(list)
practice = defaultdict(list)
editions = {}
private = {}
routes = {}
hash_data = lambda b: hashlib.sha256(b).hexdigest()


def rich(text):
    assert isinstance(text, str), str(text)[:70]
    text = text.strip().replace("$$", "$")
    assert text.count("$") % 2 == 0, text[:70]
    text = html.escape(text, quote=False)
    return re.sub(r"\$([^$]+)\$", lambda m: r"\(" + m[1] + r"\)", text).replace("\n", "<br>")


def p(text):
    return "<p>" + rich(text) + "</p>"


def save(name, obj):
    path = OUT / (name + ".json")
    b = (json.dumps(obj, ensure_ascii=False, separators=(",", ":")) + "\n").encode()
    if not path.exists() or b != path.read_bytes():
        path.write_bytes(b)


def svg(raw):
    """Convert local Matplotlib paths and internal glyph references to Arena primitives."""
    root = ET.fromstring(raw)
    for e in root.iter():
        e.tag = e.tag.split("}")[-1]
    index = {e.attrib["id"]: e for e in root.iter() if "id" in e.attrib}
    w, h = map(float, root.get("viewBox").split()[2:])
    width, height = 640, round(640*h/w)

    def copy(e):
        if e.tag in ("metadata", "style", "title"):
            return None
        if e.tag == "use":
            name = e.get("{http://www.w3.org/1999/xlink}href")
            assert name.startswith("#") and index[name[1:]].tag == "path"
            a = copy(index[name[1:]])
            a.attrib.pop("id", None)
            group = ET.Element("g", transform="translate(%s %s)" % (e.get("x", "0"),e.get("y","0")))
            group.append(a)
        else:
            assert e.tag in {"svg","defs","g","path","text","tspan","rect","clipPath"}
            group = ET.Element(e.tag)
            group.text = e.text.strip() if e.text and e.text.strip() else None
            for child in e:
                if e.tag=="defs" and child.tag=="path":
                    continue
                el = copy(child)
                if el is not None:
                    group.append(el)
        for k, v in e.attrib.items():
            if k in {"id","version","style"} and not (k=="id" and e.tag=="clipPath"):
                continue
            if e.tag=="use" and k not in {"transform"}:
                continue
            if k=="transform" and group.get(k):
                v += " " + group.get(k)
            group.set(k,v)
        for item in e.get("style","").split(";"):
            if not item.strip():
                continue
            k,v = [part.strip() for part in item.split(":",1)]
            if k=="font-style":
                continue
            group.set("opacity" if k=="stroke-opacity" else k,v)
        return group

    result = copy(root)
    result.attrib.update(xmlns="http://www.w3.org/2000/svg",width=str(width),height=str(height))
    return ET.tostring(result,encoding="utf8",xml_declaration=False),width,height


def statement(r):
    text = p(r.get("prompt") or r["question"])
    for i, part in enumerate(r.get("parts", [])):
        text += "<p><strong>("+chr(97+i)+")</strong> "+rich(part["question"])+"</p>"
    return text


def answer_fields(r):
    if r.get("type")=="mcq":
        options = {o["id"]:rich(o["text"]) for o in r["options"]}
        assert len(set(options.values())) == len(options)
        return [dict(key="choice", label="Choose one", type="choice", expected=r["answer"]["canonical"], options=options)]
    if r.get("type")=="short" and r["answer"]["type"] in ("expression","function"):
        canonical = str(r["answer"]["canonical"]).replace("**","^")
        if re.fullmatch(r"-?\d+(?:/\d+)?",canonical):
            return [dict(key="result",label="Exact value",type="number",expected=canonical)]
        if re.fullmatch(r"[xt0-9+*/^() -]+",canonical) and not re.search(r"\^\s*\(",canonical):
            var = "t" if "t" in canonical else "x"
            if var in canonical and not re.search("factoris|simplest|positive powers",r["question"],re.I):
                return [dict(key="result",label="Expression in "+var,type="expression",variables=[var],expected=canonical)]
    if "answerSpec" in r and not r.get("rubric"):
        fields = []
        for i,f in enumerate(r["answerSpec"]["fields"]):
            value=f.get("value")
            attrs = dict(key="step"+str(i),label=f["label"])
            if f["kind"]=="scalar" and re.fullmatch(r"-?\d+(?:/\d+)?",str(value)):
                fields.append(dict(**attrs,type="number",expected=str(value)))
            elif f["kind"]=="choice":
                opts={chr(65+k):rich(t) for k,t in enumerate(f["options"])}
                fields.append(dict(**attrs,type="choice",expected=chr(65+f["options"].index(value)),options=opts))
            elif f["kind"]=="poly" and not f.get("allowReciprocal") and re.fullmatch(r"[x0-9+*/^() -]+",str(value)):
                fields.append(dict(**attrs,type="polynomial",expected=value,variables=["x"],form="expanded"))
            else:
                return []
        if len(fields)==r.get("marks"):
            return fields
    return []


def criteria(r, marks):
    def convert(c):
        return dict(code=c.get("code") or c["type"],marks=c["marks"],description_html=rich(c["criterion"]))
    if r.get("parts"):
        return [dict(label="("+chr(i+97)+")",marking_criteria=[convert(c) for c in part["mark_scheme"]])
                for i,part in enumerate(r["parts"])]
    if r.get("rubric"):
        return [dict(label="",marking_criteria=[convert(c) for c in r["rubric"]])]
    steps=r.get("solutionSteps") or r["solution"]
    if marks==1:
        criteria=[dict(code="B1",marks=1,description_html=rich(steps[-1]))]
    else:
        weights=Counter(round(i*(len(steps)-1)/(marks-1)) for i in range(marks))
        criteria=[dict(code=("A" if i==len(steps)-1 else "M")+str(w),marks=w,
                       description_html=rich(steps[i])) for i,w in weights.items()]
    return [dict(label="",marking_criteria=criteria)]


def material(z, row, group, assets):
    uid = row.get("uid") or row["id"]
    source = entries[uid]
    assert source["package"]==key and source["archiveSha"]==checksum
    assert source["gate"]==("staff-only-review" if group in ("A","B") else "owner-confirmed-review")
    question = statement(row)
    steps = list(map(p,row.get("solutionSteps") or row["solution"]))
    graphics = {}
    if row.get("diagram"):
        filename, = [f for f in z.namelist() if f.endswith("/"+row["diagram"])]
        data,width,height = svg(z.read(filename))
        role = "STATEMENT" if row.get("diagram_role")=="question" or key=="0606-integration" else "SOLUTION"
        caption = "Velocity against time" if role=="STATEMENT" and key=="0606-kinematics" else (
            "Motion over the stated interval" if key=="0606-kinematics" else "Curves and boundary lines for the stated interval")
        digest=hash_data(data)
        if group in ("A","B"):
            graphics["statementGraphic" if role=="STATEMENT" else "solutionGraphic"]=dict(
                svgBase64=base64.b64encode(data).decode(),alt=caption,width=width,height=height)
        else:
            if group=="worked":
                path=ROOT/"public/assets/study/0606/calculus"/(digest+".svg")
                src="/"+path.relative_to(ROOT/"public").as_posix()
            else:
                path=OUT/"calculus"/(digest+".svg")
                file_id="pkg_"+digest
                assets.append(dict(question_uid=uid,file_id=file_id,sha256=digest,path=path.relative_to(ROOT).as_posix(),
                    width=width,height=height,size=len(data),mime="image/svg+xml",caption=caption,role=role))
                src="/api/files/"+file_id
            path.parent.mkdir(parents=True,exist_ok=True)
            if not path.exists():
                path.write_bytes(data)
            assert path.read_bytes()==data
            img=f'<p><img src="{src}" alt="{caption}" width="{width}" height="{height}"></p>'
            if role=="STATEMENT":
                question+=img
            else:
                steps[-1]+=img
    if group=="worked":
        return dict(question=question,solution=steps)
    fields=answer_fields(row) if group=="bank" and row.get("type")!="diagnostic" else []
    marks=row.get("marks") or max(1,len(fields))
    parts=criteria(row,marks)
    assert sum(c["marks"] for b in parts for c in b["marking_criteria"])==marks,uid
    solution="".join(steps)
    if group in ("A","B"):
        marking="".join("<p>"+b["label"]+" "+c["code"]+" · "+c["description_html"]+"</p>" for b in parts for c in b["marking_criteria"])
        return dict(id=uid,marks=marks,question=question,solution=solution,marking=marking,**graphics)
    route=source["route"]
    lesson=route.removeprefix("addmaths-0606-").removeprefix("series-")
    diagnostic=source["group"]=="diagnostic"
    practice[route].append(dict(uid=uid,group="diagnostic" if diagnostic else
        "mixed" if int(source["mixed"]) else "short" if fields else "written"))
    answer=solution if not fields else p("Correct option "+fields[0]["expected"]+".") if fields[0]["type"]=="choice" and len(fields)==1 else steps[-1]
    return dict(id=uid,lesson=lesson,family_uid=row.get("familyId") or uid,marks=marks,fields=fields,parts=parts,
        collection="exam" if not fields else "variant" if row.get("variant")==2 else "short",
        prompt_html=question,hint_html=p(row.get("hint") or "Identify the term or quantity you need. Write the first two steps and check the restrictions."),
        answer_html=answer,solution_html=solution,verification=uid,difficulty={"Foundation":1,"Core":2,"Advanced":4}.get(row.get("difficulty"),3))

for key, config in sources["packages"].items():
    checksum = config["sha256"]
    assert checksum in PLAN and config["source"]=="owner-confirmed-20261213"
    base = key.removeprefix("0606-")
    routes[key] = config["routes"]
    with ZipFile(source_files[checksum]) as z:
        def read(name):
            path, = [n for n in z.namelist() if n.endswith("/"+name+".json")]
            return json.loads(z.read(path).decode("utf-8-sig"))
        series=base=="series"
        bank=read("questions") if series else read("question_bank")["questions"]
        groups={"bank":bank}
        if series:
            groups["diagnostic"]=read("diagnostic")
        worked=read("worked_examples")
        if isinstance(worked,dict):
            worked=worked.get("questions") or worked["examples"]
        questions,assets=[],[]
        counts=Counter()
        for group,rows in groups.items():
            for row in rows:
                q=material(z,row,group,assets)
                route=entries[q["id"]]["route"]
                typ=practice[route][-1]["group"]
                counts[route,typ]+=1
                name={"mixed":"Mixed practice","short":"Quick check","diagnostic":"Starting point","written":"Written practice"}[typ]
                q["title"]=name+" · "+str(counts[route,typ])
                questions.append(q)
        for row in worked:
            example=material(z,row,"worked",assets)
            topic=entries[row.get("uid") or row["id"]]["route"]
            example.update(title="Worked application "+str(len(examples[topic])+1))
            examples[topic].append(example)
        private[key]=[]
        for letter in "AB":
            rows=read("heldout_tests")[letter] if series else read("test_"+letter)["questions"]
            paper=[]
            for num,row in enumerate(rows,1):
                question=material(z,row,letter,assets)
                question["title"]="Question "+str(num)
                paper.append(question)
            meta=sources["assessments"][key+"-"+letter]
            title=base.replace("-"," ").title()+" · Form "+letter
            if meta["minutes"]:
                title+=" · "+str(meta["minutes"])+" minutes"
            policy="Work without a calculator for questions 1–4. A calculator is allowed for questions 5–8" if series else (
                "Non-calculator" if letter=="A" else "Calculator allowed")
            private[key].append(dict(id=letter,title=title,marks=meta["marks"],calculatorPolicy=policy,questions=paper))
        editions[key]=dict(version="1.1.0",previous=config["priorVersion"],sha256=checksum,questions=questions,assets=assets)
        print(key,len(questions),len(worked),len(assets),Counter("choice" if q["fields"] and q["fields"][0]["type"]=="choice" else q["collection"] for q in questions))

assert len(examples)==len(practice)==36
assert len(set(questions["id"] for edition in editions.values() for questions in edition["questions"]))==1016
assert sum(len(v) for v in examples.values())==169
assert sum(r["group"]=="mixed" for refs in practice.values() for r in refs)==350
save("night-editions",editions)
save("night-study", {id:dict(examples=examples[id],practice=items) for id,items in practice.items()})
save("night-staff",private)
