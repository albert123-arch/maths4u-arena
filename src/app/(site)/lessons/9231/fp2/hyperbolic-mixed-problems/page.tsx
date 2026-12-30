import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2HyperbolicMixedDeck} from "@/lib/public-fp2-hyperbolic-mixed-problems-deck";

export const metadata:Metadata={
  title:fp2HyperbolicMixedDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Prove inverse identities, check principal branches and count intersections by combining exact algebra with interactive graphs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2HyperbolicMixedDeck}/>;
}
