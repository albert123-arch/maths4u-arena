import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsNonparamIntroDeck} from "@/lib/public-fs-understanding-non-parametric-tests-deck";

export const metadata:Metadata={
  title:fsNonparamIntroDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Choose a sign or Wilcoxon test from the target, sampling design and symmetry. Compare original values with signs, signed ranks and pooled ranks.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsNonparamIntroDeck}/>;
}
