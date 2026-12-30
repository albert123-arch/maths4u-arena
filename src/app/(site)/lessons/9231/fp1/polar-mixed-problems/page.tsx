import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1PolarMixedDeck} from "@/lib/public-fp1-polar-mixed-problems-deck";

export const metadata:Metadata={
  title:fp1PolarMixedDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Link restricted polar sketches, Cartesian equations, derivatives and area conditions in original multi-part problems.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1PolarMixedDeck}/>;
}
