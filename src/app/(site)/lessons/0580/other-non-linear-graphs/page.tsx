import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {nonlinearDeck} from "@/lib/public-nonlinear-graphs-deck";

export const metadata:Metadata={
  title:nonlinearDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Investigate cubic crossings, combinations of powers and exponential models. Refine a table, reflect a graph and test a prediction.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={nonlinearDeck}/>;
}
