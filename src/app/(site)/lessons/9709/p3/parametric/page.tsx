import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3ParametricDeck} from "@/lib/public-p3-parametric-deck";

export const metadata:Metadata={
  title:p3ParametricDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Relate simultaneous motion to two coordinate rates, check tangent directions and separate multiple visits to the same point.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3ParametricDeck}/>;
}
