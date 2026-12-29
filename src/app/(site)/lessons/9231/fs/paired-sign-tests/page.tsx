import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsNonparamPairedSignDeck} from "@/lib/public-fs-paired-sign-tests-deck";

export const metadata:Metadata={
  title:fsNonparamPairedSignDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Organise paired differences, choose the exact sign test and shade the corrected normal approximation in either direction.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsNonparamPairedSignDeck}/>;
}
