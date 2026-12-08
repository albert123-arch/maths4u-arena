from pathlib import Path
import json,sys,fitz,os
from PIL import Image,ImageDraw
p=Path(os.environ.get('MECHANICS_QA_OUT','.local/linear-momentum-20261208'));chapter=sys.argv[1]if len(sys.argv)>1 else'variable';lessons=json.loads((Path('content/original/9231-mechanics')/(chapter+'-learning-v2.json')).read_text(encoding='utf8'))['lessons'];tiles=[];report=[]
for lesson in lessons:
 f=p/(lesson['id']+'-a4.pdf');d=fitz.open(f);assert len(d)==1,(f,len(d));page=d[0];words=page.get_text('words');assert len(words)>60;assert all(-1<=w[0]<w[2]<=page.rect.width+1 and -1<=w[1]<w[3]<=page.rect.height+1 for w in words),f
 pix=page.get_pixmap(matrix=fitz.Matrix(1,1));im=Image.frombytes('RGB',[pix.width,pix.height],pix.samples);im.thumbnail((300,425));tile=Image.new('RGB',(310,450),'#ddd');tile.paste(im,(5,20));ImageDraw.Draw(tile).text((5,3),lesson['key'],fill='black');tiles.append(tile);report.append(dict(lesson=lesson['id'],pages=len(d),words=len(words),drawingPaths=len(page.get_drawings())))
cols=3 if chapter=='equilibrium'else 4;canvas=Image.new('RGB',(cols*310,((len(tiles)+cols-1)//cols)*450),'white')
for i,im in enumerate(tiles):canvas.paste(im,((i%cols)*310,(i//cols)*450))
canvas.save(p/(chapter+'-a4-contact.png'));(p/(chapter+'-prints-qa.json')).write_text(json.dumps(report,indent=2));print(report)
