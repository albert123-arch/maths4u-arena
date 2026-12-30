import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RationalGraphSolvingDeck} from "@/lib/public-fp1-rational-graph-solving-deck";

export const metadata:Metadata={
  title:fp1RationalGraphSolvingDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Solve equations and inequalities with rational graphs, moving lines and interactive intervals that keep excluded inputs out of each solution.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RationalGraphSolvingDeck}/>;
}
