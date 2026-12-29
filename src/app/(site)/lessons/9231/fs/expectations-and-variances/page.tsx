import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsMomentsDeck} from "@/lib/public-fs-expectations-and-variances-deck";

export const metadata:Metadata={
  title:fsMomentsDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Weight a density to calculate expectations and variances. Minimise squared error, combine separate branches and find the spread of nonlinear functions of a continuous variable.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsMomentsDeck}/>;
}
