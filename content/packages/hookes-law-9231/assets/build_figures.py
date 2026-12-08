"""Original diagrams. SVGs are intentionally schematic unless axes carry a numerical scale."""
from pathlib import Path
import math,json,html
import cairosvg
D=Path(__file__).parent; (D/'questions').mkdir(exist_ok=True)
ink='#26384c';grey='#65798c';pale='#e6eef4';teal='#087d80';red='#b43b43';gold='#a76213';blue='#475fb4'
class Svg:
 def __init__(self,w=760,h=240):self.w=w;self.h=h;self.s=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="{teal}"/></marker><marker id="red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="{red}"/></marker><marker id="gold" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="{gold}"/></marker></defs><rect width="100%" height="100%" fill="#ffffff" rx="12"/>']
 def line(self,x,y,X,Y,c=ink,sw=2,dash=False,arrow=None):self.s.append(f'<line x1="{x:.2f}" y1="{y:.2f}" x2="{X:.2f}" y2="{Y:.2f}" stroke="{c}" stroke-width="{sw}"'+(' stroke-dasharray="6 5"' if dash else '')+(f' marker-end="url(#{arrow})"' if arrow else '')+'/>')
 def path(self,d,c=ink,sw=2,fill='none',dash=False):self.s.append(f'<path d="{d}" stroke="{c}" stroke-width="{sw}" fill="{fill}"'+(' stroke-dasharray="6 5"' if dash else '')+' stroke-linejoin="round" stroke-linecap="round"/>')
 def txt(self,x,y,t,sz=16,c=ink,anchor='middle',bold=False):self.s.append(f'<text x="{x:.2f}" y="{y:.2f}" font-family="DejaVu Sans, Arial, sans-serif" font-size="{sz}" fill="{c}" text-anchor="{anchor}"'+(' font-weight="bold"' if bold else '')+'>'+html.escape(str(t))+'</text>')
 def dot(self,x,y,r=5,c=ink):self.s.append(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r}" fill="{c}"/>')
 def rect(self,x,y,w,h,fill=pale,c=grey,rx=4):self.s.append(f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" rx="{rx}" fill="{fill}" stroke="{c}"/>')
 def ellipse(self,x,y,rx,ry,c=grey,fill='none',dash=False):self.s.append(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" stroke="{c}" fill="{fill}"'+(' stroke-dasharray="6 5"' if dash else '')+'/>')
 def spring(self,x,y,X,Y,amp=7,turns=10,c=teal):
  L=math.hypot(X-x,Y-y); ux=(X-x)/L;uy=(Y-y)/L; pts=[]
  for i in range(2*turns+3):
   f=i/(2*turns+2);off=0 if i in (0,2*turns+2) else amp*(-1)**i
   pts.append((x+f*(X-x)-off*uy,y+f*(Y-y)+off*ux))
  self.path(' '.join(('M' if i==0 else 'L')+f'{a:.2f} {b:.2f}' for i,(a,b) in enumerate(pts)),c,2)
 def support(self,x,y,w=70):self.rect(x-w/2,y-7,w,8,pale,grey,1)
 def block(self,x,y):self.rect(x-14,y-11,28,22,teal,teal,3)
 def dim(self,x,y,X,Y,label,dx=0,dy=0):
  self.line(x,y,X,Y,grey,1); self.txt((x+X)/2+dx,(y+Y)/2+dy,label,13,grey)
 def save(self,path,png=False):
  text=''.join(self.s)+'</svg>'; path.write_text(text,encoding='utf8')
  if png:cairosvg.svg2png(bytestring=text.encode(),write_to=str(path.with_suffix('.png')),output_width=self.w*2,output_height=self.h*2)

def split(s,x):s.line(x,18,x,s.h-18,'#d8e2e9',1)
def title(s,x,t):s.txt(x,23,t,17,ink,bold=True)
def arrow(s,x,y,X,Y,label,c=teal,dx=0,dy=0):
 s.line(x,y,X,Y,c,2.1,arrow='red' if c==red else 'gold' if c==gold else 'ar');s.txt((x+X)/2+dx,(y+Y)/2+dy,label,15,c)

def model_diagram(kind,params=None,wide=False,skill=''):
 p=params or {};s=Svg(640,210);title(s,320,kind.replace('_',' ').capitalize()+' model')
 if kind in ('element','vertical','above'):
  l=p.get('l',1);L=p.get('L',1.4);scale=min(110/max(l,L,0.05),82/max(l,.05));ln=l*scale;act=max(8,L*scale)
  if kind=='above':
   O=150;P=O-act;s.dot(292,O);s.txt(269,O+4,'O');s.line(292,O,292,P,teal,2);s.block(292,P);s.txt(319,P+4,'P');s.line(245,O,340,O,grey,1,True);arrow(s,292,P+14,292,min(P+55,O-10),'mg',red,22);s.txt(435,112,'Unobstructed vertical line',14,grey)
  elif skill=='free_fall_speed_expression':
   s.support(280,48);s.dot(280,49);s.block(280,59);s.txt(240,54,'A');s.path('M294 57 Q345 66 320 87 Q298 102 303 118',grey,1.8);s.line(200,48+ln,425,48+ln,grey,1,True);s.txt(430,52+ln,'natural-length boundary',13,grey,'start');arrow(s,280,77,280,48+ln-5,'g',red,18);s.txt(320,193,'Released at A; initially slack',14,grey)
  else:
   s.support(235,45);s.dot(235,46);s.support(400,45);s.dot(400,46);s.line(235,46,235,46+ln,grey,2);s.dot(235,46+ln,4,grey);s.line(205,46+ln,435,46+ln,grey,1,True)
   if kind=='element':
    s.spring(400,46,400,46+act,7,c=teal) if skill=='compression_vs_slack' else s.line(400,46,400,46+act,teal,2)
   else:s.line(400,46,400,46+act,teal,2)
   s.block(400,46+act);s.txt(205,46+ln/2,'l',15,grey);s.txt(435,46+act/2,'L',15,teal,'start');s.txt(235,187,'Natural length',14,grey);s.txt(400,187,'Actual length / state',14,grey)
   if kind=='vertical' and act>12:arrow(s,400,46+act+13,400,min(192,46+act+44),'mg',red,22)
 elif kind=='inclined':
  s.support(265,43);P=(340,143);s.line(265,43,*P,teal,2.5);s.line(265,43,265,143,grey,1,True);s.line(265,143,340,143,grey,1,True);s.block(*P);arrow(s,334,135,302,92,'T',teal,-16,-4);arrow(s,355,143,404,143,'H',teal,0,-8);arrow(s,340,157,340,193,'mg',red,23);s.txt(290,93,'L',14,grey)
 elif kind in ('opposed','chain'):
  x=320;top=42;bot=175;s.support(x,top)
  if kind=='chain':
   L1=p.get('l1',1)+p.get('x1',.4);L2=p.get('l2',1)+p.get('x2',.4);y=top+(bot-top)*L1/(L1+L2);s.line(x,top,x,y,teal,2);s.line(x,y,x,bot,teal,2);s.block(x,y);s.block(x,bot);s.txt(x-29,y+4,'P');s.txt(x-29,bot+4,'Q');s.txt(x+48,(top+y)/2,'upper string',14,grey);s.txt(x+48,(y+bot)/2,'lower string',14,grey)
  else:
   y=top+(bot-top)*p.get('y',2)/p.get('d',4);s.support(x,bot);s.txt(x-53,top+5,'A');s.txt(x-53,bot+5,'B');
   if skill=='tension_and_thrust':s.spring(x,top,x,y);s.spring(x,y,x,bot)
   else:s.line(x,top,x,y,teal,2);s.line(x,y,x,bot,teal,2)
   s.block(x,y);s.txt(x-32,y+5,'P');s.txt(x+47,(top+y)/2,'AP',14,grey);s.txt(x+47,(y+bot)/2,'PB',14,grey)
 elif kind in ('midpoint','asymmetric'):
  if kind=='midpoint':
   b=p.get('b',3);h=p.get('y',4);sc=min(130/h,210/b);A=(320-b*sc,44);B=(320+b*sc,44);P=(320,44+h*sc);s.line(*A,*B,grey,1,True);s.line(320,44,*P,grey,1,True);s.txt(320,36,'M');s.txt(330,(44+P[1])/2,'y',14,grey,'start');s.txt((A[0]+320)/2,36,'b',14,grey);s.txt((B[0]+320)/2,36,'b',14,grey)
  else:A=(195,35);B=(382.5,72.5);P=(307.5,185);s.line(A[0],P[1],B[0],P[1],grey,1,True)
  for (x,y),lab in [(A,'A'),(B,'B')]:s.support(x,y,45);s.dot(x,y);s.txt(x,y-12,lab,15,ink);s.line(x,y,*P,teal,2.4)
  s.block(*P);s.txt(P[0]+18,P[1]+16,'P',14,ink,'start')
 elif kind=='series':
  s.support(320,43);s.spring(320,44,320,104);s.dot(320,104,4);s.spring(320,104,320,170,c=blue);s.block(320,177);s.txt(350,78,'k₁',15,teal,'start');s.txt(350,142,'k₂',15,blue,'start');s.txt(390,107,'light connector',13,grey,'start')
 elif kind=='energy':
  x1=p.get('x1',.3);x2=p.get('x2',.8);mx=max(abs(x1),abs(x2),.3)*1.15;X=lambda x:320+185*x/mx;Y=lambda x:115-72*x/mx
  s.line(105,115,535,115,grey,1.5);s.line(320,194,320,34,grey,1.5);s.path(f'M{X(x1)} 115 L{X(x1)} {Y(x1)} L{X(x2)} {Y(x2)} L{X(x2)} 115 Z',teal,1,'#cce9e8');s.line(X(-mx),Y(-mx),X(mx),Y(mx),teal,2);s.txt(536,137,'x',15,grey);s.txt(335,36,'kx',15,grey,'start');s.txt(X(x1),135,'x₁',14,ink);s.txt(X(x2),135,'x₂',14,ink);s.txt(320,201,'Area with sign gives work against the elastic force',14,grey)
 elif kind in ('horizontal','horizontal_pair','impact'):
  s.line(70,145,570,145,grey,2);A=140;B=500;P=385
  if kind=='horizontal_pair':P=A+(B-A)*p.get('y',2.4)/p.get('d',3);s.rect(A-8,75,8,70);s.rect(B,75,8,70);s.line(A,134,P,134,teal,2);s.path(f'M{P} 134 Q{(P+B)/2} 107 {B} 134',grey,2);s.block(P,134);s.txt(A,165,'A');s.txt(B,165,'B');s.txt(P,105,'P')
  elif kind=='impact':s.rect(500,80,9,65);s.spring(500,134,415,134);s.block(390,134);s.block(215,134);arrow(s,230,113,312,113,'u',teal,0,-9);s.txt(215,165,'m');s.txt(390,165,'M');s.txt(458,105,'spring',14)
  else:
   s.rect(A-8,75,8,70);s.line(A,134,P,134,teal,2);s.block(P,134);s.txt(A,165,'A');s.txt(P,165,'P');s.txt((A+P)/2,123,'elastic string',14,grey)
 elif kind=='slope':
  A=(475,45);B=(225,189.3376);s.line(*B,*A,grey,3);s.line(225,189.3376,550,189.3376,grey,1,True);P=(325,131.6025);s.line(*A,*P,teal,2.3);s.block(*P);s.txt(485,39,'A');s.txt(301,126,'P');s.txt(268,184,'30°',14,grey);s.txt(405,80,'elastic element',14,grey)
 elif kind in ('pendulum','ring'):
  a=(260,44);L0=p.get('L',1.5);r=p.get('r',.9);dep=math.sqrt(max(0,L0*L0-r*r));sc=min(135/max(dep,.1),140/max(r,.1));O=(260,44+dep*sc);P=(260+r*sc,O[1]);s.dot(*a);s.txt(a[0]-15,a[1]-8,'A' if kind=='pendulum' else 'S');s.ellipse(O[0],O[1],r*sc,17,grey,'#f4f8fa',True);s.line(*a,*O,grey,1,True);s.line(*O,*P,grey,1,True);s.line(*a,*P,teal,2.4);s.block(*P);s.txt(P[0]+18,P[1]+3,'P',14,ink,'start');s.txt((O[0]+P[0])/2,O[1]-9,'r',15,grey);s.txt((a[0]+P[0])/2+16,(a[1]+P[1])/2-5,'L',15,teal)
  if kind=='ring':
   h=p.get('h',.8);q=(260,min(180,44+h*sc));s.line(*a,*q,teal,2);s.block(*q);s.txt(q[0]-23,q[1]+4,'Q',15,ink)
 elif kind=='disc':
  R=p.get('R',2);r=p.get('L',1.5);rx=215;ry=58;s.ellipse(320,110,rx,ry,grey,'#eaf3f5');s.dot(320,110);P=(320+rx*r/R,110);s.line(320,110,*P,teal,2.2);s.block(*P);s.txt(310,96,'O');s.txt(P[0],145,'P');s.txt((320+P[0])/2,99,'r',15,grey);s.txt(320,188,'Horizontal disc; view from above at an angle',14,grey)
 elif kind=='pulley':
  s.rect(110,89,285,11,pale,grey);s.ellipse(404,87,15,15,grey,'#fff');s.line(200,73,404,73,teal,2);s.path('M404 73 Q419 73 419 88 L419 148',teal,2);s.block(200,73);s.block(419,148);s.txt(200,52,'P');s.txt(440,151,'Q',15,ink,'start');s.txt(302,65,'table segment',14,grey);s.txt(320,190,'Shown during fall, before P starts to move',14,grey)
 else:raise ValueError(kind)
 s.txt(12,204,'Schematic • not for measurement',11,grey,'start')
 return s

# 1 force-extension: comparative states.
s=Svg(760,242)
for j,(name,y,kind) in enumerate([('Natural',108,'spring'),('Extended',158,'spring'),('Compressed',78,'spring'),('Slack string',78,'slack')]):
 x=95+190*j;title(s,x,name);s.support(x,42,78);s.line(x-64,108,x+64,108,grey,1,True)
 if kind=='spring':s.spring(x,43,x,y,7,9)
 else:s.path(f'M{x} 43 Q{x-31} 53 {x} 64 T{x} {y}',grey,2)
 s.block(x,y);s.txt(x,205,['x = 0','x > 0','x < 0','L < l'][j],15,ink);s.txt(x,227,['F = 0','Tension','Thrust','T = 0'][j],14,teal)
 if j<3:split(s,190*(j+1))
s.save(D/'01-models.svg',True)
# 2 equilibrium
s=Svg(760,250);title(s,188,'Vertical equilibrium');title(s,570,'Inclined equilibrium');split(s,380)
s.support(176,45);s.line(176,45,176,164,teal,2.2);s.block(176,164);arrow(s,176,151,176,103,'T',teal,-20);arrow(s,176,177,176,222,'mg',red,24);s.txt(209,100,'L',14,grey);s.line(129,125,229,125,grey,1,True);s.txt(237,129,'l',14,grey,'start')
s.support(488,45);s.line(488,45,578,165,teal,2.3);s.line(488,45,488,165,grey,1,True);s.line(488,165,578,165,grey,1,True);s.block(578,165);arrow(s,569,153,532,104,'T',teal,-17);arrow(s,594,165,655,165,'H',teal,0,-8);arrow(s,578,178,578,222,'mg',red,25);s.txt(503,88,'θ',15,grey);s.save(D/'02-equilibrium.svg',True)
# 3 exact 3-4-5 geometry and vertical strings
s=Svg(760,260);title(s,190,'Opposed strings');title(s,570,'Midpoint attachment');split(s,360);s.support(172,43);s.support(172,229);s.txt(125,47,'A');s.txt(125,233,'B');s.line(172,43,172,136,teal,2);s.line(172,136,172,229,teal,2);s.block(172,136);s.txt(150,141,'P');arrow(s,194,128,194,75,'T₁',teal,20);arrow(s,194,145,194,203,'T₂',teal,20);arrow(s,150,150,150,195,'mg',red,-21)
A=(462,58);B=(678,58);P=(570,202);s.line(*A,*B,grey,1,True);s.line(570,58,*P,grey,1,True);s.line(*A,*P,teal,2.4);s.line(*B,*P,teal,2.4);s.support(*A,42);s.support(*B,42);s.txt(462,46,'A');s.txt(678,46,'B');s.txt(570,45,'M');s.txt(516,49,'3a',13,grey);s.txt(624,49,'3a',13,grey);s.txt(581,130,'4a',14,grey,'start');s.txt(500,131,'5a',14,teal);s.txt(641,131,'5a',14,teal);s.block(*P);arrow(s,566,190,542,158,'T',teal,-17);arrow(s,574,190,598,158,'T',teal,17);arrow(s,570,215,570,250,'mg',red,25);s.save(D/'03-systems.svg',True)
# 4 graph, x1=.3 x2=.8 k=60
s=Svg(760,252);title(s,380,'Work done = area under the force–extension graph');X=lambda x:100+550*x;Y=lambda f:205-3*f
for a in [0,.2,.4,.6,.8,1]:s.line(X(a),50,X(a),205,'#e3eaf0',1);s.txt(X(a),225,f'{a:g}',13,grey)
for f in [0,10,20,30,40,50]:s.line(100,Y(f),660,Y(f),'#e3eaf0',1);s.txt(86,Y(f)+4,str(f),13,grey,'end')
s.line(100,40,100,205,ink);s.line(100,205,680,205,ink);s.path(f'M{X(.3)} 205 L{X(.3)} {Y(18)} L{X(.8)} {Y(48)} L{X(.8)} 205Z',teal,1,'#c5e7e4');s.line(X(0),Y(0),X(.9),Y(54),teal,2.5);s.txt(73,36,'T (N)',14,grey);s.txt(664,244,'x (m)',14,grey);s.txt(X(.55),180,'ΔE = 16.5 J',16,teal,bold=True);s.save(D/'04-energy.svg',True)
# 5 plot exact v² and acceleration in separate panels
s=Svg(760,270);title(s,380,'First descent: m = 1 kg, l = 1.5 m, k = 20 N/m');xm=(1+math.sqrt(7))/2
for idx,(title0,fun,Ymax,Ymin) in enumerate([('Speed squared',lambda x:30+20*x-20*x*x,40,0),('Downward acceleration',lambda x:10-20*x,15,-30)]):
 left=48+idx*380;right=350+idx*380;top=55;bottom=225;X=lambda x:left+(right-left)*x/1.9;Y=lambda y:bottom-(bottom-top)*(y-Ymin)/(Ymax-Ymin)
 s.txt((left+right)/2,44,title0,15,ink,bold=True);s.line(left,top,left,bottom,ink,1.5);s.line(left,Y(0),right,Y(0),ink,1.5)
 for x in [0,.5,1,1.5]:s.line(X(x),top,X(x),bottom,'#e3eaf0',1);s.txt(X(x),bottom+17,str(x),12,grey)
 for y in ([0,10,20,30,40] if idx==0 else [-30,-20,-10,0,10]):s.txt(left-8,Y(y)+4,str(y),12,grey,'end');s.line(left,Y(y),right,Y(y),'#e3eaf0',.7)
 s.path(' '.join(('M' if j==0 else 'L')+f'{X(xm*j/100):.3f} {Y(fun(xm*j/100)):.3f}' for j in range(101)),teal if idx==0 else blue,2.7)
 for x,label in [(0,'first taut'),(.5,'a = 0'),(xm,'v = 0')]:s.dot(X(x),Y(fun(x)),4,red);s.line(X(x),Y(fun(x)),X(x),bottom,grey,1,True)
 s.txt((left+right)/2,bottom+36,'Extension x (m)',13,grey)
s.save(D/'05-events.svg',True)
# 6 rough plane FBD
s=Svg(760,240);title(s,380,'Uphill sliding on a rough plane');A=(552,50);P=(370,155.08);B=(240,230.14);s.line(*B,*A,grey,3);s.line(240,230,590,230,grey,1,True);s.line(*A,*P,teal,2.3);s.block(*P);s.txt(552,43,'A');s.txt(294,221,'30°',14,grey);u=(math.cos(math.pi/6),-0.5);normal=(-.5,-math.cos(math.pi/6));arrow(s,378,150,378+70*u[0],150+70*u[1],'T',teal,0,-9);arrow(s,360,161,360-67*u[0],161-67*u[1],'F',gold,-10,-10);arrow(s,370,144,370+65*normal[0],144+65*normal[1],'R',teal,-17,0);arrow(s,370,168,370,220,'mg',red,25);arrow(s,430,75,430+45*u[0],75+45*u[1],'motion',teal,-10,-10);s.txt(112,58,'F = μR',17,ink);s.txt(112,84,'R = mg cos 30°',15,grey);s.save(D/'06-friction.svg',True)
# 7 states
s=Svg(760,225)
for j,(name,Y) in enumerate([('Release',52),('Slack fall',88),('First taut',115),('First turn',167)]):
 x=95+j*190;title(s,x,name);s.support(x,42);s.line(x-65,115,x+65,115,grey,1,True)
 if j==1:s.path(f'M{x} 42 Q{x-35} 56 {x} 71 T{x} {Y}',grey,2)
 elif j>=2:s.line(x,42,x,Y,teal,2.3)
 s.block(x,Y);s.txt(x,205,['v = 0, T = 0','T = 0','x = 0','v = 0, T > 0'][j],14,ink)
 if j<3:split(s,(j+1)*190)
s.save(D/'07-stages.svg',True)
# 8 conical and disc
s=Svg(760,245);title(s,190,'Elastic conical pendulum');title(s,570,'Elastic string on a disc');split(s,380);A=(130,42);O=(130,182);P=(242,182);s.ellipse(*O,112,18,grey,'#f1f7f7',True);s.line(*A,*O,grey,1,True);s.line(*O,*P,grey,1,True);s.line(*A,*P,teal,2.3);s.dot(*A);s.block(*P);arrow(s,235,171,205,134,'T',teal,-15);arrow(s,242,195,242,233,'mg',red,23);s.txt(147,85,'θ',15,grey);s.txt(192,103,'L = l + x',15,teal);s.txt(182,172,'r',15,grey)
s.ellipse(570,132,170,63,grey,'#e7f1f3');s.dot(570,132);s.line(570,132,695,132,teal,2.3);s.block(695,132);s.txt(558,119,'O');s.txt(632,120,'r',15,grey);arrow(s,678,132,624,132,'T',teal,0,25);s.txt(570,224,'Extension = r − l',16,ink);s.save(D/'08-circular.svg',True)
# 9 flow diagram
s=Svg(760,205)
for j,(label,sub) in enumerate([('Geometry','Actual lengths'),('Active forces','Tension / thrust'),('Method','Force or energy'),('First event','Check feasibility')]):
 x=12+190*j;s.rect(x,62,164,82,'#edf4f6',teal,8);s.txt(x+82,93,label,16,ink,bold=True);s.txt(x+82,118,sub,13,grey)
 if j<3:arrow(s,x+165,104,x+188,104,'',teal)
s.txt(380,31,'Model → solve → check → interpret',20,ink,bold=True);s.txt(380,182,'If the constraint changes, start a new phase with the correct boundary data.',14,grey);s.save(D/'09-roadmap.svg',True)
# Each exam question receives a model-specific schematic (no inferred numeric answers labelled).
qs=json.loads((D.parent/'practice/questions.json').read_text())['questions'];count=0
for q in qs:
 if q['mode']=='WRITTEN':
  s=model_diagram(q['diagram_model'],q['diagram_params'],skill=q['skill']);s.save(D.parent/q['diagram']);count+=1
print('9 theory SVG + PNG figures;',count,'written-item SVGs')
