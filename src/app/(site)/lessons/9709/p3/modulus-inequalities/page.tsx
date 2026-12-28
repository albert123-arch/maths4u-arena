import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3ModulusInequalitiesDeck} from "@/lib/public-p3-modulus-inequalities-deck";

export const metadata:Metadata={
  title:p3ModulusInequalitiesDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Solve linear modulus inequalities using distances, sign restrictions and exact endpoint tests.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3ModulusInequalitiesDeck}/>;
}
