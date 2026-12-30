import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1PolarSketchesDeck} from "@/lib/public-fp1-sketching-polar-curves-deck";

export const metadata:Metadata={
  title:fp1PolarSketchesDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Sketch polar curves with exact rays, admissible intervals, open endpoints, changing radii, symmetry and the limiting height of an unbounded branch.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1PolarSketchesDeck}/>;
}
