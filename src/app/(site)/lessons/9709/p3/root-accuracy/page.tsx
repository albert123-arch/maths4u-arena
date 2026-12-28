import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3RootAccuracyDeck} from "@/lib/public-p3-root-accuracy-deck";

export const metadata:Metadata={
  title:p3RootAccuracyDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Certify decimal places and significant figures for a root using signs at rounding boundaries, including negative roots and the change of scale at ten.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3RootAccuracyDeck}/>;
}
