import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3RFormDeck} from "@/lib/public-p3-r-form-deck";

export const metadata:Metadata={
  title:p3RFormDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Match sine and cosine coefficients, interpret amplitude and phase, find restricted extrema and solve for a target level.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3RFormDeck}/>;
}
