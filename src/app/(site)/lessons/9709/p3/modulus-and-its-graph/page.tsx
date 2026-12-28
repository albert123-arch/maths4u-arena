import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3ModulusGraphsDeck} from "@/lib/public-p3-modulus-graphs-deck";

export const metadata:Metadata={
  title:p3ModulusGraphsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Measure distances, reflect linear graphs, read branch gradients and predict the range and number of level crossings.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3ModulusGraphsDeck}/>;
}
