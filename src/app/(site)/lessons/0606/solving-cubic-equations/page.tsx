import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amSolveCubicsDeck} from "@/lib/public-am-solve-cubics-deck";

export const metadata:Metadata={
  title:amSolveCubicsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Solve cubic equations over the real numbers. Test a first root, solve the remaining quadratic exactly and investigate repeated roots and intersections.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amSolveCubicsDeck}/>;
}
