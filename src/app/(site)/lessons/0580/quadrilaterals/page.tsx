import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {quadsDeck} from "@/lib/public-quads-deck";

export const metadata:Metadata={
  title:quadsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Investigate the sides, angles and diagonals of quadrilaterals. Test a claim by building a counterexample.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={quadsDeck}/>;
}
