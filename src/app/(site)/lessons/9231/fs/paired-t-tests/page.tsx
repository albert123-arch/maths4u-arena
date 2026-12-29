import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsPairedTDeck} from "@/lib/public-fs-paired-t-tests-deck";

export const metadata:Metadata={
  title:fsPairedTDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Pair observations before testing, reconstruct signed changes from cross products and evaluate claims about a mean improvement.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsPairedTDeck}/>;
}
