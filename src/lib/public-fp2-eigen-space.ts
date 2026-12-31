import {dot,origin,point,times,type Scene,type V} from "./public-p3-space";

export type Square3=[V,V,V];
export const applyThree=(A:Square3,v:V):V=>[dot(A[0],v),dot(A[1],v),dot(A[2],v)];
export const matrixTex=(A:Square3)=>"\\begin{pmatrix}"+A.map(row=>row.join("&")).join("\\\\")+"\\end{pmatrix}";

export function imageTrial(A:Square3,v:V,value:number,title:string,prompt:string,hint:string){
  const w=applyThree(A,v),test=times(value,v);
  const same=(p:V,q:V)=>p.every((e,i)=>Math.abs(e-q[i])<1e-9);
  const equal=same(w,v),nullImage=same(w,origin),zero=same(v,origin);
  const scene:Scene={points:[],segments:[]};
  if(!zero)scene.segments.push([origin,v,"arrow"]);
  if(!nullImage&&!equal)scene.segments.push([origin,w,"second"]);
  if(!zero&&!equal&&!nullImage)scene.segments.push([v,w,"guide"]);
  scene.points.push(["O",origin]);
  if(!zero)scene.points.push(["V",v]);
  if(!nullImage&&!equal)scene.points.push(["W",w]);
  const caption=zero?"V and W coincide with O":equal?"W coincides with V":nullImage?"W coincides with O":"V → W";
  const valid=!zero&&same(w,test);
  const guide="V is "+point(v)+". W is the image under A. "+prompt;
  const report=(zero?"Zero input excluded.":valid?"Eigenpair.":"Pair fails.")+" Av = "+point(w)+". λv = "+point(test)+".";
  return {A,v,w,test,value,title,guide,report,caption,scene,hint,
    formula:"A="+matrixTex(A)+",\\quad \\lambda="+value};
}
