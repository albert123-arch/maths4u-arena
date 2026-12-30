import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2HyperbolicGraphsDeck} from "@/lib/public-fp2-hyperbolic-graphs-deck";

export const metadata:Metadata={
  title:fp2HyperbolicGraphsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Sketch all six hyperbolic functions, move an asymptote, fold or reflect a graph and count exact intersections.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2HyperbolicGraphsDeck}/>;
}
