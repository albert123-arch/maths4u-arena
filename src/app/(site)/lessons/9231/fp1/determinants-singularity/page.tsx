import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1DeterminantsDeck} from "@/lib/public-fp1-determinants-singularity-deck";

export const metadata:Metadata={
  title:fp1DeterminantsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Choose a cofactor expansion, track row operations and solve parameter conditions for singular and non-singular matrices.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1DeterminantsDeck}/>;
}
