import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3NaturalLogsDeck} from "@/lib/public-p3-natural-logs-deck";

export const metadata:Metadata={
  title:p3NaturalLogsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Reflect exponential and logarithmic graphs, vary the rate and solve equations, inequalities and growth models.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3NaturalLogsDeck}/>;
}
