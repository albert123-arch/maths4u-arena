import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2DifferentiationMixedDeck} from "@/lib/public-fp2-differentiation-mixed-deck";

export const metadata:Metadata={
  title:fp2DifferentiationMixedDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Solve linked problems on implicit curves, moving points, hyperbolic identities, inverse functions and local expansions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2DifferentiationMixedDeck}/>;
}
