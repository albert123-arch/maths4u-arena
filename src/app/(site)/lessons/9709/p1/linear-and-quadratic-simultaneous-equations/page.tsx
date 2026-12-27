import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1SimultaneousDeck} from "@/lib/public-p1-simultaneous-deck";

export const metadata:Metadata={
  title:p1SimultaneousDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Substitute a line into a parabola, a circle or an equation with xy. Match both coordinates and connect the number of solutions with the graphs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1SimultaneousDeck}/>;
}
