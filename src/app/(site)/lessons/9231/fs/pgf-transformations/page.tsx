import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsPgfTransformDeck} from "@/lib/public-fs-pgf-transformations-deck";

export const metadata:Metadata={
  title:fsPgfTransformDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Rescore counts, distinguish repeated observations from repeated values and read the signed exponents of independent differences.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsPgfTransformDeck}/>;
}
