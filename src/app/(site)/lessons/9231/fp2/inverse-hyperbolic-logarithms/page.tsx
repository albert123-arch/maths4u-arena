import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2HyperbolicLogarithmsDeck} from "@/lib/public-fp2-inverse-hyperbolic-logarithms-deck";

export const metadata:Metadata={
  title:fp2HyperbolicLogarithmsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Derive the principal logarithmic forms from exponentials. Track rejected roots, reciprocal domains and exact inverse equations.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2HyperbolicLogarithmsDeck}/>;
}
