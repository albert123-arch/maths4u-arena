"""Original, geometry-specific question diagrams. No calculated answers in labels.
Question figures use model data for written variant 0. Schematic diagrams not to scale
where the question does not determine the geometry. Run after build_bank.py.
"""
from pathlib import Path
import json,math,html
D=Path(__file__).parent;B=D.parent/'practice/questions.json';out=D/'questions';out.mkdir(exist_ok=True)
C='#0d7976';G='#526579';I='#22394e';R='#b66a20'
def ln(x,y,X,Y,style=''):
 return f'<line x1="{x:.4g}" y1="{y:.4g}" x2="{X:.4g}" y2="{Y:.4g}" stroke="{G}" stroke-width="1.8" {style}/>'
def tx(x,y,t,anchor='start'):
 return f'<text x="{x:.4g}" y="{y:.4g}" text-anchor="{anchor}" font-family="Arial,sans-serif" font-size="12" fill="{I}">{html.escape(str(t))}</text>'
def circ(x,y,r,dash=False):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{G}" stroke-width="1.6"'+(' stroke-dasharray="5 4"' if dash else '')+'/>'
def pt(x,y,t='',dx=6,dy=-6):return f'<circle cx="{x:.4g}" cy="{y:.4g}" r="4" fill="{C}"/>'+tx(x+dx,y+dy,t)
def path(pts,color=C):return '<path d="'+' '.join(('M' if i==0 else 'L')+f'{x:.4g} {y:.4g}' for i,(x,y) in enumerate(pts))+f'" fill="none" stroke="{color}" stroke-width="2.6"/>'
def sample(a,b,f,n=100):return [f(a+(b-a)*i/n) for i in range(n+1)]
def poly(pts):return '<polygon points="'+' '.join(f'{x:.4g},{y:.4g}' for x,y in pts)+'" fill="#dcefed" stroke="'+G+'" stroke-width="1.5"/>'
def wrap(s,label):return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 240" role="img" aria-label="'+html.escape(label,quote=True)+'"><rect width="440" height="240" rx="10" fill="#f9fbfc"/>'+s+tx(12,230,'Schematic • dimensions and model as stated in the question')+'</svg>'
def disc(skill):
 if skill=='rotating_cylinder':return ln(110,45,110,200)+ln(330,45,330,200)+'<ellipse cx="220" cy="45" rx="110" ry="22" fill="none" stroke="'+G+'"/>'+ln(220,45,220,200,'stroke-dasharray="4 4"')+pt(330,115,'P')+ln(220,115,330,115,'stroke-dasharray="4 4"')+tx(265,107,'r')+tx(110,18,'Vertical wall')
 if skill=='counterweight_speed_range':return ln(45,70,395,70)+pt(300,70,'P')+ln(220,70,300,70)+ln(220,70,220,175)+pt(220,175,'Q')+pt(220,70,'O',-13,-8)+tx(255,62,'r')+tx(235,179,'Stationary')
 if skill=='linked_horizontal_particles':return circ(210,115,96)+pt(210,115,'O',-16,-5)+ln(210,115,306,115)+pt(258,115,'P')+pt(306,115,'Q')+tx(229,137,'1 m')+tx(274,137,'1 m')
 if skill=='compare_orbits':return circ(115,120,48)+circ(305,120,96)+pt(115,120,'A centre',-22,17)+pt(305,120,'B centre',-20,17)+ln(115,120,163,120)+ln(305,120,401,120)+pt(163,120,'A')+pt(401,120,'B')+tx(130,111,'1 m')+tx(339,111,'2 m')
 if skill=='elastic_rough_disc':return circ(215,115,96)+pt(215,115,'O',-15,17)+pt(311,115,'P')+path([(215+i*8,115+(0 if i in [0,12] else 6*(-1)**i)) for i in range(13)])+tx(243,103,'r = 1.5 m')+tx(30,26,'Horizontal elastic string')
 return circ(215,115,94)+pt(215,115,'O',-15,17)+pt(309,115,'P')+ln(215,115,309,115,'stroke-dasharray="4 4"')+tx(245,105,'r = 2 m')
def conical(skill):
 if skill=='asymmetric_strings':
  return ln(130,16,130,205)+ln(130,20,250,180-0)+ln(130,210,250,180)+pt(130,20,'A',-20,-3)+pt(130,210,'B',-20,0)+pt(250,180,'P')+ln(130,180,250,180,'stroke-dasharray="4 4"')+tx(178,173,'r')+tx(145,100,'4 m')+tx(142,200,'9/4 m') # geometry corrected below
 if skill=='smooth_conical_surface':
  return path([(95,36),(220,203),(345,36)],G)+ln(220,36,220,203,'stroke-dasharray="4 4"')+ln(220,103,295,103,'stroke-dasharray="4 4"')+pt(295,103,'P')+tx(252,97,'r')+tx(175,155,'h = 2 m')+tx(230,185,'α')
 c=.6 if skill not in ('smooth_ring_counterweight',) else .5;s=math.sqrt(1-c*c);o=(210,40);p=(210+140*s,40+140*c);body=ln(*o,*p)+ln(o[0],o[1],o[0],p[1],'stroke-dasharray="4 4"')+ln(o[0],p[1],p[0],p[1],'stroke-dasharray="4 4"')+pt(*o,'O',-15,-8)+pt(*p,'P')+tx((o[0]+p[0])/2,p[1]-6,'r')+tx(222,70,'θ')
 if skill=='bowl_orbit_ratio':body+=path(sample(-math.pi/2,math.pi/2,lambda a:(210+140*math.sin(a),40+140*math.cos(a))),G)
 if skill=='smooth_ring_counterweight':body+=ln(210,40,210,190)+pt(210,190,'Q')
 if skill=='elastic_conical_pendulum':body+=tx(285,60,'stretched length L')
 return body

def bank(skill):
 t={'smooth_bank':.2,'bank_friction_direction':.5,'bank_speed_interval':.4,'bank_zero_lower_limit':.2}[skill];a=math.atan(t);c=math.cos(a);s=math.sin(a);x=220;y=120;return ln(x-150*c,y+150*s,x+150*c,y-150*s)+ln(x-150*c,y+150*s,x+150*c,y+150*s,'stroke-dasharray="4 4"')+pt(x,y,'P')+tx(110,y+150*s-8,'α')+tx(24,28,'Centre of circular path to the left')+tx(260,206,'tan α = '+{.2:'1/5',.5:'1/2',.4:'2/5'}[t])
def vertical(skill):
 if skill=='joined_arcs_speed_range':
  beta=math.acos(.75);r=78;J=(220,135);o=(J[0]+r*math.sin(beta),J[1]+r*math.cos(beta));o1=(J[0]-r*math.sin(beta),J[1]-r*math.cos(beta));# radii at J opposite, tangent shared
  return path(sample(-beta,0,lambda a:(o[0]+r*math.sin(a),o[1]-r*math.cos(a))),C)+path(sample(0,beta,lambda a:(o1[0]+r*math.sin(a),o1[1]+r*math.cos(a))),G)+pt(*J,'J')+pt(*o,'O')+ln(*o,*J,'stroke-dasharray="4 4"')+pt(o[0],o[1]-r,'Crest')+tx(o[0]-28,o[1]-35,'β')
 if skill=='peg_changes_centre':
  return path(sample(-1.15,1.15,lambda a:(220+135*math.sin(a),65+135*math.cos(a))),G)+circ(220,132.5,67.5)+ln(220,65,220,200)+pt(220,65,'Pivot')+pt(220,132.5,'Peg')+pt(220,200,'P')+tx(227,102,'2 m')+tx(228,170,'new radius')
 if skill in ['outside_hemisphere_release','inverse_exterior_release','hemisphere_landing']:
  return path(sample(-math.pi/2,math.pi/2,lambda a:(220+90*math.sin(a),175-90*math.cos(a))),G)+ln(85,175,355,175)+pt(220,175,'O',-15,15)+pt(220,85,'A')+ln(220,85,275,85)+tx(277,80,'u')+ln(220,175,220,85,'stroke-dasharray="4 4"')+tx(230,140,'r')
 end=math.radians(120) if skill=='finite_arc_endpoint' else math.pi if skill=='arc_end_then_projectile' else 2*math.pi
 cx=220;cy=117;r=88
 body=path(sample(0,end,lambda a:(cx+r*math.sin(a),cy+r*math.cos(a))),G) if end<2*math.pi else circ(cx,cy,r)
 body+=pt(cx,cy,'O',-16,0)+pt(cx,cy+r,'A',-17,0)+ln(cx,cy,cx,cy+r,'stroke-dasharray="4 4"')+tx(cx+7,cy+50,'r')+ln(cx,cy+r,cx+54,cy+r)+tx(cx+58,cy+r,'u')
 angles={'vertical_energy_radial':math.acos(.5),'arbitrary_starting_point':math.acos(-.2),'inverse_measured_reaction':math.acos(-.6),'threaded_bead_force_measurements':math.acos(.6),'finite_arc_endpoint':math.radians(120)}
 if skill in angles:
  a=angles[skill];p=(cx+r*math.sin(a),cy+r*math.cos(a));body+=pt(*p,'P')+ln(cx,cy,*p,'stroke-dasharray="4 4"')+tx(cx+20,cy+30,'θ')
  if skill=='arbitrary_starting_point':a0=math.acos(.6);p0=(cx+r*math.sin(a0),cy+r*math.cos(a0));body+=pt(*p0,'Initial point')+ln(cx,cy,*p0,'stroke-dasharray="4 4"')
 if skill in ('arc_end_then_projectile','inverse_tension_ratio','limiting_complete_circle','rigid_rod_compression','complete_circle_and_string_strength'):body+=pt(cx,cy-r,'Top')
 if skill=='inelastic_impact_then_circle':body+=pt(cx-75,cy+r,'Incoming mass',-50,-8)+ln(cx-70,cy+r,cx-12,cy+r)
 return body
obj=json.loads(B.read_text())
for q in obj['questions']:
 if q['mode']!='WRITTEN':continue
 s=q['skill'];lesson=q['lesson']
 if lesson<=2 or s=='elastic_rough_disc':body=disc(s)
 elif lesson in (3,5):
  if s=='asymmetric_strings':
   # Actual proportions: r=3, h1=4, h2=9/4, common scale 28 px/m.
   x=156;y=134;p=(240,134);a=(156,22);b=(156,197);body=ln(156,12,156,211)+ln(*a,*p)+ln(*b,*p)+ln(x,y,*p,'stroke-dasharray="4 4"')+pt(*a,'A',-18,0)+pt(*b,'B',-18,0)+pt(*p,'P')+tx(160,75,'4 m')+tx(161,173,'9/4 m')+tx(189,128,'3 m')
  else:body=conical(s)
 elif lesson==4:body=bank(s)
 else:body=vertical(s)
 name=q['id']+'.svg';(out/name).write_text(wrap(body,s.replace('_',' ')))
 q['diagram']={'path':'assets/questions/'+name,'alt':s.replace('_',' ')+' schematic; refer to the written data for dimensions.','kind':'original_schematic','not_to_scale':True}
B.write_text(json.dumps(obj,indent=2,ensure_ascii=False))
p=D.parent/'practice/manifest.json';m=json.loads(p.read_text());m['written_question_svg_diagrams']=len(list(out.glob('*.svg')));m['lesson_svg_diagrams']=10;m['interactive_modes']=10;p.write_text(json.dumps(m,indent=2))
print('question figures:',m['written_question_svg_diagrams'])
