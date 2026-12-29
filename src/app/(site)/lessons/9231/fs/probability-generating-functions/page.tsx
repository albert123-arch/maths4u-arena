import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsPgfIntroDeck} from "@/lib/public-fs-probability-generating-functions-deck";

export const metadata:Metadata={
  title:fsPgfIntroDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Construct and evaluate a probability generating function from a finite law. Inspect coefficients, missing outcomes, normalisation and parity.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsPgfIntroDeck}/>;
}
