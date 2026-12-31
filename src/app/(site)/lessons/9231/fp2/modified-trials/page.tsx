import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2ModifiedTrialDeck} from "@/lib/public-fp2-modified-trials-deck";

export const metadata:Metadata={
  title:fp2ModifiedTrialDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Identify a trial already in the complementary function and verify the extra power of x by substitution.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2ModifiedTrialDeck}/>;
}
