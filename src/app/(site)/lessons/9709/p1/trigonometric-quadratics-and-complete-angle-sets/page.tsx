import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1TrigQuadraticsDeck} from "@/lib/public-p1-trig-quadratics-deck";

export const metadata:Metadata={
  title:p1TrigQuadraticsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Separate algebraic roots from admissible ratios and use graphs, transformed inputs and original conditions to check every solution.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1TrigQuadraticsDeck}/>;
}
