import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1PlaneEquationsDeck} from "@/lib/public-fp1-equations-of-planes-deck";

export const metadata:Metadata={
  title:fp1PlaneEquationsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Construct a plane from a normal or two directions. Move a point in space, convert equations and investigate collinear points.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1PlaneEquationsDeck}/>;
}
