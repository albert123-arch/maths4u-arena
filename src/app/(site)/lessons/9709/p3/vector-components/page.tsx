import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3ComponentsDeck} from "@/lib/public-p3-vector-components-deck";

export const metadata:Metadata={
  title:p3ComponentsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Rotate 3D vector diagrams, build displacements and unit vectors, compare diagonals and locate a midpoint in space.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3ComponentsDeck}/>;
}
