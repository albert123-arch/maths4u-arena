"""Add an OCR text layer to preserved original mark-scheme figures."""

from concurrent.futures import ProcessPoolExecutor
import argparse
from collections import Counter
import hashlib
import io
import json
from pathlib import Path

import fitz
from PIL import Image


def transcribe(input_data):
    q_id, assets, tessdata = input_data
    layers = []
    for asset in assets:
        raw = Path(asset['path']).read_bytes()
        if hashlib.sha256(raw).hexdigest() != asset['sha256']:
            return q_id, None, 'source image hash changed'
        try:
            if Path(asset['path']).suffix.lower() == '.svg':
                with fitz.open(stream=raw, filetype='svg') as image:
                    document = fitz.open('pdf', image.convert_to_pdf())
            else:
                with Image.open(io.BytesIO(raw)) as image:
                    w, h = image.size
                factor = min(1, 600 / w)
                document = fitz.open()
                page = document.new_page(width=w*factor, height=h*factor)
                page.insert_image(page.rect, stream=raw)
            with document:
                page = document[0]
                width, height = page.rect.width, page.rect.height
                if not 1 <= width <= 10000 or not 1 <= height <= 10000:
                    return q_id, None, 'unsupported source dimensions'
                dpi = max(72, min(160, int(3600 * 72 / max(width, height))))
                text_page = page.get_textpage_ocr(language='eng', dpi=dpi, full=True, tessdata=tessdata)
                spans = []
                flags = fitz.TEXTFLAGS_DICT & ~fitz.TEXT_PRESERVE_IMAGES
                for block in page.get_text('dict', flags=flags, textpage=text_page)['blocks']:
                    for line in block.get('lines', []):
                        for span in line['spans']:
                            text = span['text'].strip()
                            x0, _, x1, _ = span['bbox']
                            y = span['origin'][1]
                            if text and 0 <= x0 < width and 0 < y <= height and x1 > x0:
                                spans.append({'x':round(x0,3),'y':round(y,3),'width':round(x1-x0,3),
                                              'size':round(span['size'],3),'text':text[:400]})
                if not spans or len(spans) > 800:
                    return q_id, None, 'no usable text layer'
                layers.append({'href':asset['href'],'width':round(width,3),'height':round(height,3),'lines':spans})
        except (OSError,ValueError,RuntimeError):
            return q_id, None, 'source image could not be read'
    return q_id, {'images':layers}, None


def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--index',type=Path,required=True)
    cli.add_argument('--extracted',type=Path,required=True)
    cli.add_argument('--bank',type=Path,required=True)
    cli.add_argument('--tessdata',type=Path,required=True)
    cli.add_argument('--output',type=Path,required=True)
    args=cli.parse_args()
    index=json.loads(args.index.read_text(encoding='utf8'))
    matched={row['id'] for paper in map(json.loads,args.extracted.read_text(encoding='utf8').splitlines()) for row in paper['existing']}
    source_assets={}
    for path in (args.bank/'batches').glob('assets-*.json'):
        for asset in json.loads(path.read_text(encoding='utf8')):
            if asset.get('role') not in {'MARK_SCHEME','SOLUTION'}:
                continue
            local=(args.bank/asset['file']).resolve()
            if local.is_relative_to(args.bank.resolve()) and local.is_file():
                source_assets[asset['sourceUrl']]={'path':str(local),'sha256':asset['sha256']}
    jobs=[]
    holds={}
    counts=Counter()
    for q in index['questions']:
        if q['id'] in matched:
            continue
        assets=[dict(source_assets.get(asset['href'], {}), **asset) for asset in q['markSchemes']]
        if not assets or not all(asset.get('path') for asset in assets):
            holds[q['id']]='no exact local source image'
            counts[q['syllabus'],'held']+=1
            continue
        jobs.append((q['id'],assets,str(args.tessdata.resolve())))
        counts[q['syllabus'],'queued']+=1
    proposals={}
    with ProcessPoolExecutor(max_workers=4) as executor:
        for done,(qid,text,error) in enumerate(executor.map(transcribe,jobs,chunksize=2),1):
            if error:
                holds[qid]=error
            else:
                proposals[qid]=text
            if done % 100 == 0:
                print(json.dumps({'reviewed':done,'text_layers':len(proposals)}),flush=True)
    args.output.write_text(json.dumps({'proposals':proposals,'holds':holds},ensure_ascii=False),encoding='utf8')
    print(json.dumps({'digitized':len(proposals),'holds':len(holds),'by_source':[list(k)+[v] for k,v in counts.items()]}),flush=True)


if __name__=='__main__':
    main()
